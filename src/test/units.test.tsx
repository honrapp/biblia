import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { greeting, initials, passwordProblem, safeNext, slugify } from "../lib/format";
import { compressVerses, expandVerses, verseRef } from "../components/legacy";
import { Markdown } from "../lib/markdown";

describe("format", () => {
  it("cumprimenta conforme o horário", () => {
    expect(greeting(new Date("2026-12-09T08:00:00"))).toBe("Bom dia");
    expect(greeting(new Date("2026-12-09T14:00:00"))).toBe("Boa tarde");
    expect(greeting(new Date("2026-12-09T21:00:00"))).toBe("Boa noite");
    expect(greeting(new Date("2026-12-09T03:00:00"))).toBe("Boa noite");
  });

  it("aceita apenas redirecionamentos internos (evita open redirect)", () => {
    expect(safeNext("/meu-espaco")).toBe("/meu-espaco");
    expect(safeNext("//evil.com")).toBe("/inicio");
    expect(safeNext("https://evil.com")).toBe("/inicio");
    expect(safeNext("/\\evil.com")).toBe("/inicio");
    expect(safeNext(null, "/x")).toBe("/x");
  });

  it("gera slugs sem acentos", () => {
    expect(slugify("Oração e Esperança!")).toBe("oracao-e-esperanca");
  });

  it("gera iniciais", () => {
    expect(initials("Maria da Silva")).toBe("MS");
    expect(initials("")).toBe("?");
  });
});

describe("versículos", () => {
  it("compacta e expande intervalos", () => {
    expect(compressVerses([5, 1, 2, 3, 3])).toBe("1-3,5");
    expect(expandVerses("1-3,5")).toEqual([1, 2, 3, 5]);
    expect(verseRef("jo", 3, [16, 17])).toBe("jo.3:16-17");
  });
});

describe("senha", () => {
  it("exige 8 caracteres com letras e números", () => {
    expect(passwordProblem("abc")).not.toBeNull();
    expect(passwordProblem("abcdefgh")).not.toBeNull();
    expect(passwordProblem("12345678")).not.toBeNull();
    expect(passwordProblem("honra2026")).toBeNull();
  });
});

describe("Markdown seguro", () => {
  it("renderiza títulos, listas e citações", () => {
    render(<Markdown source={"## Título\n\n- um\n- dois\n\n> citação **forte**"} />);
    expect(screen.getByRole("heading", { name: "Título" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("forte").tagName).toBe("STRONG");
  });

  it("não cria links javascript: nem injeta HTML", () => {
    const { container } = render(<Markdown source={"[clique](javascript:alert(1)) <img src=x onerror=alert(1)>"} />);
    expect(container.querySelector("a")).toBeNull();
    expect(container.querySelector("img")).toBeNull();
  });
});
