import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";

import { BriefcaseBusiness, FolderOpen, Plus, Search } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

import { AppShell } from "@/components/AppShell";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";
import { officeDatabase } from "@/lib/office-database";

import { formatDate } from "@/lib/format";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Clientes | Gestão Administrativa | SCC Adv" },
      {
        name: "description",
        content:
          "Busca e cadastro de clientes do escritório Souza, Craveiro & Corradi Advogados.",
      },
      { property: "og:title", content: "Clientes | Gestão Administrativa | SCC Adv" },
      {
        property: "og:description",
        content: "Lista de clientes, pastas no Drive e cadastro de novos clientes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ClientsPage,
});

function isClientIncomplete(client: {
  cpf_cnpj: string | null;
  cep: string | null;
  street: string | null;
  email: string | null;
  phone: string | null;
}) {
  return !client.cpf_cnpj?.trim() ||
    (!client.cep?.trim() && !client.street?.trim()) ||
    
    !client.phone?.trim();
}

function ClientsPage() {
  const [term, setTerm] = useState("");
    const [captacao, setCaptacao] = useState("todas");
  const [pagamento, setPagamento] = useState("todas");
  const [modalidade, setModalidade] = useState("todas");
  type ContratoResumo = { client_id: string; captacao: string | null; payment_method: string | null; modality: string | null };
  const { data: contractData, isLoading: contractCountsLoading } = useQuery({
    queryKey: ["contract-counts", "filtros"],
    queryFn: async () => {
      const { data, error } = await officeDatabase(supabase)
        .from("contracts")
        .select("client_id, captacao, payment_method, modality")
        .eq("situacao", "ativo")
        .eq("rascunho", false);
      if (error) throw error;
      const counts: Record<string, number> = {};
      const porCliente: Record<string, ContratoResumo[]> = {};
      for (const row of (data ?? []) as unknown as ContratoResumo[]) {
        counts[row.client_id] = (counts[row.client_id] ?? 0) + 1;
        (porCliente[row.client_id] ??= []).push(row);
      }
      return { counts, porCliente };
    },
  });
  const contractCounts = contractData?.counts;
  const filtrandoContrato = captacao !== "todas" || pagamento !== "todas" || modalidade !== "todas";


    // Clientes que este usuário já abriu (os demais ganham a etiqueta "Novo").
  const { data: vistos } = useQuery({
    queryKey: ["clientes-vistos"],
    queryFn: async () => {
      const db = supabase as unknown as {
        from: (t: string) => { select: (c: string) => PromiseLike<{ data: Array<{ cliente_id: string }> | null; error: unknown }> };
      };
      const { data, error } = await db.from("clientes_vistos").select("cliente_id");
      if (error) throw error;
      return new Set((data ?? []).map((linha) => linha.cliente_id));
    },
  });

  const { data: clients, isLoading } = useQuery({
    queryKey: ["clients"],
    queryFn: async () => {
            const { data, error } = await officeDatabase(supabase)
        .from("clients")
        .select("id, name, person_type, cpf_cnpj, cep, street, email, phone, city, state, drive_folder_id, drive_folder_url, drive_error, created_at")
                .eq("rascunho", false)
        .eq("etapa" as never, "cliente" as never) // aguardando assinatura fica no Início
        .order("name");
      if (error) throw error;
      return data;
    },
  });

  

    const search = term.trim().toLowerCase();
  const filtered = (clients ?? []).filter((c) => {
    const matchesSearch = search.length === 0
      ? true
      : [c.name, c.cpf_cnpj, c.email, c.phone]
          .filter(Boolean)
          .some((field) => String(field).toLowerCase().includes(search));
        if (!matchesSearch) return false;
    if (!filtrandoContrato) return true;
    return (contractData?.porCliente[c.id] ?? []).some((contrato) =>
      (captacao === "todas" || (captacao === "nenhuma" ? !contrato.captacao || contrato.captacao === "Nenhuma" : contrato.captacao === captacao)) &&
      (pagamento === "todas" || contrato.payment_method === pagamento) &&
      (modalidade === "todas" || contrato.modality === modalidade),
    );
  });
      const totalActiveProcesses = (clients ?? []).reduce(
    (total, client) => total + (contractCounts?.[client.id] ?? 0),
    0,
  );


  return (
    <AppShell>
            <PageHeader
        title="Clientes"
        subtitle="Busque por nome, CPF/CNPJ, e-mail ou telefone."
        action={(
          <Button asChild>
            <Link to="/clientes/novo">
              <Plus className="size-4" />
                            Novo Cliente
            </Link>
          </Button>
        )}
      />

                        <div className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
        <div className="relative col-span-2 sm:min-w-[280px] sm:flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
            placeholder="Buscar cliente…"
            className="pl-9"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
        </div>
                <Select value={captacao} onValueChange={setCaptacao}>
          <SelectTrigger className="w-full sm:w-48" aria-label="Filtrar por captação"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="todas">Todas as Captações</SelectItem>
            {["Tráfego Pago", "Indicação", "Parceria", "Prospecção Ativa", "Cliente Recorrente"].map((opcao) => <SelectItem key={opcao} value={opcao}>{opcao}</SelectItem>)}
            <SelectItem value="nenhuma">Sem Captação</SelectItem>
          </SelectContent>
        </Select>
        <Select value={pagamento} onValueChange={setPagamento}>
          <SelectTrigger className="w-full sm:w-44" aria-label="Filtrar por forma de pagamento"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="todas">Todas as Formas</SelectItem>
            {["Cartão", "PIX", "Boleto"].map((opcao) => <SelectItem key={opcao} value={opcao}>{opcao}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={modalidade} onValueChange={setModalidade}>
          <SelectTrigger className="w-full sm:w-44" aria-label="Filtrar por modalidade"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="todas">Todas as Modalidades</SelectItem>
            <SelectItem value="parcelado">Pró-labore</SelectItem>
            <SelectItem value="exito">Somente Êxito</SelectItem>
            <SelectItem value="probono">Pro Bono</SelectItem>
          </SelectContent>
        </Select>
        {filtrandoContrato ? (
          <Button type="button" variant="ghost" size="sm" className="w-full sm:w-auto" onClick={() => { setCaptacao("todas"); setPagamento("todas"); setModalidade("todas"); }}>
            Limpar Filtros
          </Button>
        ) : null}
        <div className="flex items-center justify-center gap-3 rounded-xl border border-[#E6E1D8] bg-white px-3 py-1.5 shadow-sm sm:ml-auto sm:min-w-44 sm:justify-start sm:px-4 sm:py-3">
          <div className="hidden rounded-lg bg-[#F1EEE7] p-2 sm:block">
            <BriefcaseBusiness className="size-5 text-accent" />
          </div>
          <div className="flex flex-row-reverse items-baseline gap-1.5 sm:block">
            <p className="text-xs text-muted-foreground">Contratos Ativos</p>
            <p className="text-base font-semibold tabular-nums sm:text-xl">
                            {contractCountsLoading ? "—" : totalActiveProcesses}
            </p>
          </div>
        </div>
      </div>

            <div className="panel mt-6 overflow-hidden border-t-2 border-t-accent">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cliente</TableHead>
              <TableHead>CPF/CNPJ</TableHead>
              <TableHead>Contato</TableHead>
              <TableHead>Cidade</TableHead>
              <TableHead>Contratos Ativos</TableHead>
              <TableHead>Cadastro</TableHead>
              <TableHead className="text-right">Pasta</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && (
              <TableRow>
                <TableCell colSpan={7} className="py-10 text-center text-muted-foreground">
                  Carregando clientes…
                </TableCell>
              </TableRow>
            )}

            {!isLoading && filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="py-10 text-center text-muted-foreground">
                  {clients?.length
                    ? "Nenhum cliente encontrado para essa busca."
                    : "Nenhum cliente cadastrado ainda."}
                </TableCell>
              </TableRow>
            )}

            {filtered.map((client) => (
                            <TableRow key={client.id} className="h-20">
                <TableCell>
                  <Link
                    to="/clientes/$clientId"
                    params={{ clientId: client.id }}
                    className="font-medium underline-offset-4 hover:text-accent hover:underline"
                  >
                                        {client.name}
                  </Link>
                  {vistos && !vistos.has(client.id) ? (
                    <Badge className="ml-2 align-middle border-transparent bg-[#0F2340] text-[10px] font-semibold text-white hover:bg-[#0F2340]">
                      Novo
                    </Badge>
                  ) : null}
                                    
                  {isClientIncomplete(client) ? (
                    <Badge className="ml-2 align-middle border-transparent bg-[#E8B9A5] text-[#7A3F2D] hover:bg-[#E8B9A5] text-[10px]">
                      Cadastro incompleto
                    </Badge>
                  ) : null}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {client.cpf_cnpj || "—"}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  <div>{client.email || "—"}</div>
                  <div>{client.phone || ""}</div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {[client.city, client.state].filter(Boolean).join(" / ") || "—"}
                </TableCell>
                <TableCell className="text-sm font-medium tabular-nums">
                                    {contractCountsLoading
                    ? "—"
                    : contractCounts?.[client.id] ?? 0}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {formatDate(client.created_at)}
                </TableCell>
                <TableCell className="text-right">
                  {client.drive_folder_url ? (
                    <a
                      href={client.drive_folder_url}
                      target="_blank"
                      rel="noreferrer"
                      title="Abrir pasta no Google Drive"
                      className="inline-flex items-center justify-center rounded-md p-2 text-accent hover:bg-secondary"
                    >
                      <FolderOpen className="size-4" />
                    </a>
                  ) : (
                    <span
                      title={
                        client.drive_error ??
                        "Pasta no Drive ainda não criada — conecte a conta do escritório."
                      }
                      className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground/50"
                    >
                      <FolderOpen className="size-4" />
                    </span>
                  )}
                </TableCell>
              </TableRow>
            ))}
                    </TableBody>
        </Table>
        <div className="flex items-center justify-between border-t border-[#E6E1D8] bg-[#FBFAF7] px-6 py-4 text-sm text-muted-foreground">
                    <span>{`Exibindo ${filtered.length} cliente${filtered.length === 1 ? "" : "s"}${filtrandoContrato ? " (filtro aplicado aos contratos ativos)" : ""}`}</span>
          <span>Ordenado por nome</span>
        </div>
      </div>
    </AppShell>
  );
}
