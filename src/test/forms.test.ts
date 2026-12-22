import { describe, expect, it } from "vitest";
import { commissionSchema, contactSchema } from "@/lib/forms";

const validCommission = {
  nome: "Ana",
  contato: "@ana",
  modalidade: "chibi",
  ideia: "Uma bruxinha chibi com chapéu de estrelas",
  orcamento: "Até R$ 100",
};

describe("commission form rules", () => {
  it("accepts a complete request", () => {
    expect(commissionSchema.safeParse(validCommission).success).toBe(true);
  });

  it("requires the idea description to have at least 20 characters", () => {
    expect(commissionSchema.safeParse({ ...validCommission, ideia: "curto" }).success).toBe(false);
  });

  it("requires a modality and a budget", () => {
    expect(commissionSchema.safeParse({ ...validCommission, modalidade: "" }).success).toBe(false);
    expect(commissionSchema.safeParse({ ...validCommission, orcamento: "" }).success).toBe(false);
  });
});

describe("contact form rules", () => {
  it("rejects an invalid e-mail", () => {
    expect(
      contactSchema.safeParse({ nome: "Ana", email: "ana", mensagem: "Olá, tudo bem por aí?" })
        .success,
    ).toBe(false);
  });
});
