'use client';

import Icon from "@/components/dashboard/Icon";
import MetricCard from "@/components/dashboard/MetricCard";
import { getDashboardData } from "@/services/dashboard";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const currentDate = new Date();
  const monthNames = [
    "janeiro", "fevereiro", "março", "abril", "maio", "junho",
    "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"
  ];
  const monthName = monthNames[currentDate.getMonth()];
  const year = currentDate.getFullYear();

  const [dashboardData, setDashboardData] = useState({
    orders: 0,
    products: 0,
    revenue: 0,
    averageTicket: 0,
  });

  useEffect(() => {
    async function fetchDashboardData() {
      const data = await getDashboardData();

      setDashboardData(data);
    }

    fetchDashboardData();
  }, []);

  return (
    <div className="flex-1 overflow-y-auto bg-(--background)">
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-(--foreground)">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
            Resumo do mês de {monthName} {year}
          </p>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Faturamento Mensal"
            value={dashboardData.revenue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            icon={<Icon name="dollar" />}
          />
          <MetricCard
            title="Pedidos no Mês"
            value={String(dashboardData.orders)}
            icon={<Icon name="cart" />}
          />
          <MetricCard
            title="Total de Produtos"
            value={String(dashboardData.products)}
            icon={<Icon name="box" />}
          />
          <MetricCard
            title="Ticket Médio"
            value={dashboardData.averageTicket.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            icon={<Icon name="chart" />}
          />
        </div>
      </div>
    </div>
  );
}
