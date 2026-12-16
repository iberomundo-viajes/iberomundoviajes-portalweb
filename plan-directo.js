// Plan directo de Iberomundo España. Importes en céntimos y fechas de calendario.
const PlanIberomundo = (() => {
  const euro = new Intl.NumberFormat('es-ES', {style:'currency', currency:'EUR'});
  const money = cents => euro.format(cents / 100);
  const dateText = d => d.toISOString().slice(0, 10).split('-').reverse().join('/');
  const madrid = new Intl.DateTimeFormat('sv-SE', {
    timeZone:'Europe/Madrid', year:'numeric', month:'2-digit', day:'2-digit'
  });
  const el = id => document.getElementById(id);
  const chat = message => 'https://wa.me/34697797858?text=' + encodeURIComponent(message);

  // El último abono absorbe el redondeo. Si el saldo es muy pequeño,
  // se distribuyen los céntimos sobrantes sin crear cuotas negativas.
  function split(balance, months) {
    const regular = Math.round(balance / months);
    let remaining = balance;
    return Array.from({length:months}, (_, i) => {
      const after = months - i - 1;
      const amount = after ? Math.min(regular, remaining - after) : remaining;
      remaining -= amount;
      return amount;
    });
  }

  function table(id, total, amounts, dates) {
    let paid = total - amounts.reduce((sum, n) => sum + n, 0);
    el(id).innerHTML = amounts.map((n, i) => {
      paid += n;
      const cells = [dates ? dates[i] : 'Mes ' + (i + 1), money(n), money(paid), money(total - paid)];
      return '<tr class="border-t">' + cells.map(value =>
        '<td class="py-2 pr-1">' + value + '</td>').join('') + '</tr>';
    }).join('');
  }

  function direct(total, months, route) {
    const input = el('direct-initial');
    const departure = el('directo-salida').value;
    const link = el('directo-whatsapp');
    const summary = el('directo-resumen');
    link.removeAttribute('href');
    link.setAttribute('aria-disabled','true');
    link.style.display = 'none';
    el('directo-desglose').innerHTML = '';
    if (!input.validity.valid || !input.value || input.valueAsNumber > total / 100) {
      summary.textContent = 'Indica un pago inicial entre 0 € y ' + money(total) + ' con hasta dos decimales.';
      return;
    }
    const initial = Math.round(input.valueAsNumber * 100);
    const balance = total - initial;
    const header = 'Pago inicial ' + money(initial) + ' · Saldo pendiente ' + money(balance) + '. ';
    if (!balance) {
      summary.textContent = header + 'El importe está cubierto. No quedan abonos.';
      return;
    }
    if (balance < months) {
      summary.textContent = header + 'El saldo es demasiado pequeño para ese número de abonos.';
      return;
    }
    if (!departure || !el('directo-salida').validity.valid) {
      summary.textContent = header + 'Elige una fecha de salida válida.';
      return;
    }
    const flight = new Date(departure + 'T00:00:00Z');
    const limit = new Date(flight);
    limit.setUTCDate(limit.getUTCDate() - 45);
    const dates = Array.from({length:months}, (_, i) => {
      const month = limit.getUTCMonth() - months + 1 + i;
      const d = new Date(Date.UTC(limit.getUTCFullYear(), month + 1, 0));
      d.setUTCDate(Math.min(limit.getUTCDate(), d.getUTCDate()));
      return d;
    });
    const today = new Date(madrid.format(new Date()) + 'T00:00:00Z');
    if (dates[0] < today) {
      summary.textContent = header + 'El primer pago ya habría vencido. Elige menos abonos o una salida posterior.';
      return;
    }
    const amounts = split(balance, months);
    const labels = dates.map(dateText);
    table('directo-desglose', total, amounts, labels);
    summary.textContent = header + 'Último abono el ' + dateText(limit) + ', 45 días antes de salir. La columna Pagado incluye el pago inicial.';
    const schedule = labels.map((day,i) => day + ' · ' + money(amounts[i]));
    link.href = chat(['Hola, quiero consultar el plan directo de Iberomundo para ' + route + '.',
      'Salida ' + dateText(flight) + ' · Total simulado ' + money(total), header,
      months + ' abonos orientativos', ...schedule, '¿Podéis confirmar tarifa y condiciones?'].join('\n'));
    link.removeAttribute('aria-disabled');
    link.style.display = '';
  }

  function bind(refresh) {
    for (const id of ['direct-initial','directo-salida']) {
      const field = el(id);
      field.addEventListener('input',refresh);
      field.addEventListener('change',refresh);
    }
  }

  function initRoute(route) {
    const price = el('sim-precio');
    const buttons = document.querySelectorAll('[data-meses]');
    let months = 6;
    function refresh() {
      const total = Math.round(Number(price.value) * 100);
      const amounts = split(total, months);
      el('sim-precio-txt').textContent = money(total);
      el('sim-cuota').textContent = money(amounts[0]);
      el('sim-resumen').textContent = money(total) + ' en ' + months + ' meses. Reparto orientativo sin costes financieros.';
      table('sim-desglose', total, amounts);
      el('sim-whatsapp').href = chat('Hola, quiero cotizar un vuelo ' + route + ' de ' + money(total) + ' en ' + months + ' meses. ¿Qué condiciones hay disponibles?');
      buttons.forEach(b => {
        const active = Number(b.dataset.meses) === months;
        b.classList.toggle('bg-brand-blue',active);
        b.classList.toggle('text-white',active);
        b.classList.toggle('bg-white',!active);
        b.classList.toggle('text-brand-blue',!active);
        b.setAttribute('aria-pressed',String(active));
      });
      direct(total, months, route);
    }
    buttons.forEach(b => b.addEventListener('click', () => {
      months = Number(b.dataset.meses);
      refresh();
    }));
    bind(refresh);
    price.addEventListener('input',refresh);
    refresh();
  }
  return {split, money, table, direct, bind, initRoute};
})();
