import { z } from "zod";

export const commissionSchema = z.object({
  nome: z.string().trim().min(2, "Conte seu nome (pelo menos 2 letras).").max(80),
  contato: z
    .string()
    .trim()
    .min(3, "Informe um e-mail, @ ou outro contato.")
    .max(120, "Contato muito longo."),
  modalidade: z.string().min(1, "Escolha uma modalidade."),
  ideia: z
    .string()
    .trim()
    .min(20, "Descreva sua ideia com pelo menos 20 caracteres.")
    .max(2000, "Descrição muito longa (máx. 2000)."),
  referencias: z.string().trim().max(1000).optional(),
  adicionais: z.string().trim().max(1000).optional(),
  orcamento: z.string().min(1, "Escolha uma faixa de orçamento."),
});

export type CommissionValues = z.infer<typeof commissionSchema>;

export const contactSchema = z.object({
  nome: z.string().trim().min(2, "Conte seu nome (pelo menos 2 letras).").max(80),
  email: z.string().trim().email("Informe um e-mail válido.").max(160),
  mensagem: z
    .string()
    .trim()
    .min(10, "Escreva uma mensagem com pelo menos 10 caracteres.")
    .max(2000),
});

export type ContactValues = z.infer<typeof contactSchema>;
