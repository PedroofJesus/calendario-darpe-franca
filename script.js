:root {
  --bg: #f4f6f9;
  --card: #ffffff;
  --primary: #1e3a5f;
  --primary-light: #e8eef5;
  --border: #d8e0e8;
  --text: #1f2937;
  --muted: #6b7280;
  --presidio: #fee2e2;
  --presidio-text: #991b1b;
  --clinica: #dcfce7;
  --clinica-text: #166534;
  --repouso: #dbeafe;
  --repouso-text: #1e40af;
  --hospital: #fef3c7;
  --hospital-text: #92400e;
  --unscheduled-bg: #eef2f6;
  --unscheduled-card: #f8fafc;
  --unscheduled-border: #94a3b8;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  padding: 24px;
}

.container {
  max-width: 1360px;
  margin: 0 auto;
}

header {
  background: var(--primary);
  color: #ffffff;
  padding: 20px 24px;
  border-radius: 10px 10px 0 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

header h1 {
  font-size: 1.35rem;
  font-weight: 600;
}

header p {
  font-size: 0.9rem;
  opacity: 0.85;
}

/* Barra de Legenda e Filtros */
.toolbar {
  background: var(--card);
  padding: 12px 24px;
  border-left: 1px solid var(--border);
  border-right: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.filter-group {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: #ffffff;
  color: var(--text);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
  -webkit-tap-highlight-color: transparent;
}

.filter-btn:hover {
  background: #f8fafc;
}

.filter-btn.active {
  background: var(--primary);
  color: #ffffff;
  border-color: var(--primary);
}

.legend-hint {
  color: var(--muted);
  font-size: 0.8rem;
  font-style: italic;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  display: inline-block;
  flex-shrink: 0;
}

.dot-presidio {
  background: var(--presidio);
  border: 1px solid var(--presidio-text);
}

.dot-clinica {
  background: var(--clinica);
  border: 1px solid var(--clinica-text);
}

.dot-repouso {
  background: var(--repouso);
  border: 1px solid var(--repouso-text);
}

.dot-hospital {
  background: var(--hospital);
  border: 1px solid var(--hospital-text);
}

.error-banner {
  display: none;
  background: #fee2e2;
  color: #991b1b;
  padding: 12px 16px;
  border-left: 4px solid #991b1b;
  font-size: 0.85rem;
}

.calendar-wrapper {
  overflow-x: auto;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 0 0 10px 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

/* Tabela Desktop */
table.desktop-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  min-width: 1050px;
}

table.desktop-table thead th {
  background: var(--primary-light);
  color: var(--primary);
  font-weight: 700;
  font-size: 0.88rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  padding: 12px 8px;
  border: 1px solid var(--border);
  text-align: center;
}

table.desktop-table thead th.week-col {
  width: 110px;
  background: #dce5ef;
}

table.desktop-table tbody td {
  border: 1px solid var(--border);
  vertical-align: top;
  padding: 10px 8px;
  height: 145px;
  background: #ffffff;
}

table.desktop-table tbody td.week-label {
  background: #f8fafc;
  font-weight: 700;
  color: var(--primary);
  text-align: center;
  vertical-align: middle;
  font-size: 0.88rem;
}

/* Grade Compacta Mobile (estilo calendário de parede) */
.mobile-wall-calendar {
  display: none;
}

.wall-weekdays {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  background: var(--primary-light);
  border-bottom: 1px solid var(--border);
}

.wall-weekdays div {
  text-align: center;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--primary);
  padding: 8px 2px;
  border-right: 1px solid var(--border);
}

.wall-weekdays div:last-child {
  border-right: none;
}

.wall-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
}

.wall-cell {
  min-height: 78px;
  border-right: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 4px 3px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  background: #ffffff;
  cursor: pointer;
  transition: background-color 0.12s ease;
  -webkit-tap-highlight-color: transparent;
  overflow: hidden;
}

.wall-cell:nth-child(7n) {
  border-right: none;
}

.wall-cell:nth-last-child(-n+7) {
  border-bottom: none;
}

.wall-cell.empty {
  background: #fafbfc;
  cursor: default;
}

.wall-cell.selected {
  background: #eff6ff;
  box-shadow: inset 0 0 0 2px var(--primary);
}

.wall-cell-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1px;
}

.wall-week-tag {
  font-size: 0.64rem;
  font-weight: 700;
  color: var(--muted);
  padding: 1px 4px;
  border-radius: 4px;
}

.wall-cell.selected .wall-week-tag {
  background: var(--primary);
  color: #ffffff;
}

.wall-pill {
  font-size: 0.61rem;
  font-weight: 600;
  line-height: 1.15;
  padding: 2px 3px;
  border-radius: 3px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wall-pill.presidio {
  background: var(--presidio);
  color: var(--presidio-text);
  border-left: 2px solid var(--presidio-text);
}

.wall-pill.clinica {
  background: var(--clinica);
  color: var(--clinica-text);
  border-left: 2px solid var(--clinica-text);
}

.wall-pill.repouso {
  background: var(--repouso);
  color: var(--repouso-text);
  border-left: 2px solid var(--repouso-text);
}

.wall-pill.hospital {
  background: var(--hospital);
  color: var(--hospital-text);
  border-left: 2px solid var(--hospital-text);
}

/* Painel do dia selecionado no mobile */
.wall-day-drawer {
  background: #f8fafc;
  border-top: 2px solid var(--primary);
  padding: 14px;
}

.wall-drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.wall-drawer-title {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--primary);
}

.wall-drawer-sub {
  font-size: 0.75rem;
  color: var(--muted);
}

.wall-drawer-empty {
  font-size: 0.84rem;
  color: var(--muted);
  padding: 6px 0;
}

/* Cartões de Evento Agendado */
.event {
  padding: 6px 8px;
  border-radius: 6px;
  font-size: 0.8rem;
  line-height: 1.3;
  margin-bottom: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease, filter 0.12s ease;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.event:hover {
  transform: translateY(-1px);
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.12);
  filter: brightness(0.97);
}

.event:active {
  transform: scale(0.99);
}

.event:last-child {
  margin-bottom: 0;
}

.event-meta {
  display: block;
  font-size: 0.72rem;
  opacity: 0.88;
  margin-top: 2px;
  font-weight: 500;
}

.presidio {
  background: var(--presidio);
  color: var(--presidio-text);
  border-left: 3px solid var(--presidio-text);
}

.clinica {
  background: var(--clinica);
  color: var(--clinica-text);
  border-left: 3px solid var(--clinica-text);
}

.repouso {
  background: var(--repouso);
  color: var(--repouso-text);
  border-left: 3px solid var(--repouso-text);
}

.hospital {
  background: var(--hospital);
  color: var(--hospital-text);
  border-left: 3px solid var(--hospital-text);
}

.empty-day {
  color: #cbd5e1;
  font-size: 0.78rem;
  text-align: center;
  padding-top: 45px;
}

/* Seção Divergente: Localidades sem dia da semana fixado */
.unscheduled {
  margin-top: 28px;
  background: var(--unscheduled-bg);
  border: 1px solid #cbd5e1;
  border-top: 4px solid #475569;
  border-radius: 10px;
  padding: 18px 24px;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
}

.unscheduled-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.unscheduled h2 {
  font-size: 1rem;
  color: #1e293b;
}

.unscheduled-tag {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  background: #e2e8f0;
  color: #334155;
  padding: 3px 9px;
  border-radius: 999px;
}

.unscheduled-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 10px;
}

.unscheduled-card {
  background: var(--unscheduled-card);
  color: #1e293b;
  border: 1px dashed var(--unscheduled-border);
  border-left-width: 4px;
  border-left-style: solid;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 0.84rem;
  line-height: 1.35;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.12s ease;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.unscheduled-card:hover {
  background: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);
}

.unscheduled-card:active {
  transform: scale(0.99);
}

.unscheduled-card.presidio {
  border-left-color: var(--presidio-text);
}

.unscheduled-card.clinica {
  border-left-color: var(--clinica-text);
}

.unscheduled-card.repouso {
  border-left-color: var(--repouso-text);
}

.unscheduled-card.hospital {
  border-left-color: var(--hospital-text);
}

.unscheduled-badge {
  display: inline-block;
  margin-top: 6px;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 4px;
  background: #e2e8f0;
  color: #334155;
}

.unscheduled-empty {
  color: var(--muted);
  font-size: 0.85rem;
}

/* Modal / Popup */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 1000;
  backdrop-filter: blur(2px);
}

.modal-backdrop.open {
  display: flex;
  animation: fadeIn 0.15s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-card {
  background: #ffffff;
  width: 100%;
  max-width: 460px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  box-shadow: 0 20px 35px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  animation: slideUp 0.18s ease-out;
}

@keyframes slideUp {
  from { transform: translateY(10px); opacity: 0.9; }
  to { transform: translateY(0); opacity: 1; }
}

.modal-header {
  background: var(--primary);
  color: #ffffff;
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.modal-header h3 {
  font-size: 1.05rem;
  line-height: 1.35;
  font-weight: 600;
}

.modal-badge {
  display: inline-block;
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  margin-bottom: 6px;
}

.modal-close {
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 6px;
  opacity: 0.85;
}

.modal-close:hover {
  opacity: 1;
  background: rgba(255, 255, 255, 0.15);
}

.modal-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  overflow-y: auto;
}

.info-row {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding-bottom: 12px;
  border-bottom: 1px solid #eef2f6;
}

.info-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.info-label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--muted);
}

.info-value {
  font-size: 0.95rem;
  color: var(--text);
  line-height: 1.4;
}

.action-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}

.action-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  border-radius: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  background: var(--primary-light);
  color: var(--primary);
}

.action-chip:hover {
  filter: brightness(0.95);
}

.action-chip.whatsapp {
  background: #dcfce7;
  color: #166534;
}

.modal-footer {
  padding: 12px 20px;
  background: #f8fafc;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: flex-end;
}

.btn-close {
  background: var(--primary);
  color: #ffffff;
  border: none;
  padding: 8px 18px;
  border-radius: 6px;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-close:hover {
  filter: brightness(1.08);
}

/* Ajustes Mobile */
@media (max-width: 768px) {
  body {
    padding: 10px;
  }

  header {
    padding: 14px 16px;
  }

  header h1 {
    font-size: 1.12rem;
  }

  header p {
    font-size: 0.82rem;
  }

  .toolbar {
    padding: 10px 14px;
    gap: 8px;
  }

  .filter-btn {
    padding: 5px 10px;
    font-size: 0.76rem;
  }

  .legend-hint {
    font-size: 0.76rem;
  }

  .calendar-wrapper {
    overflow-x: visible;
  }

  table.desktop-table {
    display: none;
  }

  .mobile-wall-calendar {
    display: block;
  }

  .event {
    padding: 10px 12px;
    font-size: 0.85rem;
    margin-bottom: 8px;
  }

  .event:hover {
    transform: none;
    box-shadow: none;
    filter: none;
  }

  .unscheduled {
    margin-top: 28px;
    padding: 16px;
  }

  .unscheduled-card {
    padding: 12px;
    font-size: 0.86rem;
  }

  .btn-close {
    width: 100%;
    padding: 11px 18px;
    font-size: 0.95rem;
  }
}

@media print {
  body {
    padding: 0;
    background: #fff;
  }
  .calendar-wrapper, .unscheduled {
    box-shadow: none;
  }
  .toolbar, .modal-backdrop, .mobile-wall-calendar {
    display: none !important;
  }
  table.desktop-table {
    display: table;
  }
}
