import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { budgetOptions, commissionServices } from "@/data/site";
import { commissionSchema, type CommissionValues } from "@/lib/forms";

const fieldClass = "rounded-xl border-border bg-background/60 focus-visible:ring-primary";

export function CommissionForm({ defaultModalidade }: { defaultModalidade?: string | undefined }) {
  const [sent, setSent] = useState<string | null>(null);
  const form = useForm<CommissionValues>({
    resolver: zodResolver(commissionSchema),
    defaultValues: {
      nome: "",
      contato: "",
      modalidade: defaultModalidade ?? "",
      ideia: "",
      referencias: "",
      adicionais: "",
      orcamento: "",
    },
  });

  useEffect(() => {
    if (defaultModalidade) form.setValue("modalidade", defaultModalidade);
  }, [defaultModalidade, form]);

  const onSubmit = async (values: CommissionValues) => {
    await new Promise((r) => setTimeout(r, 700));
    setSent(values.nome.split(" ")[0] ?? values.nome);
    toast.success("Pedido enviado (demonstração)", {
      description: "Nesta versão de teste nenhuma mensagem é enviada de verdade.",
    });
    form.reset({ ...form.getValues(), ideia: "", referencias: "", adicionais: "" });
  };

  if (sent) {
    return (
      <div className="flex animate-page flex-col items-center gap-4 rounded-3xl border border-primary/40 bg-card p-10 text-center shadow-glow">
        <CheckCircle2 className="size-12 text-success" />
        <h3 className="font-display text-2xl font-bold">Pedido recebido, {sent}!</h3>
        <p className="max-w-md text-muted-foreground">
          Seu pedido foi recebido nesta demonstração. Na versão final, você receberá a resposta pelo
          contato informado.
        </p>
        <Button variant="glass" size="xl" onClick={() => setSent(null)}>
          Fazer outro pedido
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="grid gap-5 rounded-3xl border border-border/60 bg-card p-6 shadow-card sm:p-8 md:grid-cols-2"
      >
        <FormField
          control={form.control}
          name="nome"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome</FormLabel>
              <FormControl>
                <Input placeholder="Como posso te chamar?" className={fieldClass} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="contato"
          render={({ field }) => (
            <FormItem>
              <FormLabel>E-mail ou contato</FormLabel>
              <FormControl>
                <Input placeholder="email@exemplo.com ou @usuario" className={fieldClass} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="modalidade"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Modalidade desejada</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className={fieldClass}>
                    <SelectValue placeholder="Escolha uma modalidade" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {commissionServices.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="orcamento"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Orçamento disponível</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className={fieldClass}>
                    <SelectValue placeholder="Escolha uma faixa" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {budgetOptions.map((b) => (
                    <SelectItem key={b} value={b}>
                      {b}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="ideia"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel>Descrição da ideia</FormLabel>
              <FormControl>
                <Textarea
                  rows={5}
                  placeholder="Conte sobre o personagem, a pose, a expressão, o clima…"
                  className={fieldClass}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="referencias"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel>Referências visuais</FormLabel>
              <FormControl>
                <Textarea
                  rows={3}
                  placeholder="Cole links de imagens, Pinterest, ficha do personagem…"
                  className={fieldClass}
                  {...field}
                />
              </FormControl>
              <FormDescription>Opcional · um link por linha.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="adicionais"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel>Informações adicionais</FormLabel>
              <FormControl>
                <Textarea
                  rows={3}
                  placeholder="Prazo, uso da arte, fundo desejado…"
                  className={fieldClass}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:col-span-2">
          <p className="text-xs text-muted-foreground">
            Formulário demonstrativo — nenhum dado é enviado nesta versão.
          </p>
          <Button type="submit" variant="hero" size="xl" disabled={form.formState.isSubmitting}>
            <Send />
            {form.formState.isSubmitting ? "Enviando…" : "Enviar pedido"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
