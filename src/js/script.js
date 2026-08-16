const SEU_WHATSAPP = "5546991032063"; // Coloque seu número aqui

document.addEventListener('DOMContentLoaded', () => {
  const paymentSelect = document.getElementById('paymentMethod');
  const changeContainer = document.getElementById('changeContainer');
  const orderForm = document.getElementById('orderForm');

  // Controle de visibilidade do campo de troco
  paymentSelect.addEventListener('change', (e) => {
    if (e.target.value === 'Dinheiro') {
      changeContainer.classList.remove('hidden');
    } else {
      changeContainer.classList.add('hidden');
    }
  });

  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Captura os sabores com quantidade maior que 0
    const qtyInputs = document.querySelectorAll('.slice-qty');
    const selectedSlices = [];

    qtyInputs.forEach(input => {
      const qty = parseInt(input.value);
      if (qty > 0) {
        const flavor = input.getAttribute('data-flavor');
        selectedSlices.push({ flavor, qty });
      }
    });

    // Validação se escolheu ao menos 1 fatia
    if (selectedSlices.length === 0) {
      alert("Por favor, selecione a quantidade de pelo menos uma fatia!");
      return;
    }

    // Captura das informações fixas de entrega exibidas no banner
    const deliveryDate = document.getElementById('infoDate').textContent.trim();
    const deliveryTime = document.getElementById('infoTime').textContent.trim();

    const cakeObs = document.getElementById('cakeObs').value.trim();
    const clientName = document.getElementById('clientName').value;
    const clientPhone = document.getElementById('clientPhone').value;
    const paymentMethod = paymentSelect.value;
    const changeValue = document.getElementById('changeValue').value.trim();

    // Montagem da mensagem formatada
    let message = `*🍰 NOVO PEDIDO DE FATIAS 🍰*\n\n`;
    message += `*Cliente:* ${clientName}\n`;
    message += `*Contato:* ${clientPhone}\n\n`;
    message += `*Fatias Selecionadas:*\n`;
    
    selectedSlices.forEach(item => {
      message += `• ${item.qty}x ${item.flavor}\n`;
    });

    if (cakeObs) {
      message += `\n*Obs:* ${cakeObs}\n`;
    }

    message += `\n*Data Agendada:* ${deliveryDate}\n`;
    message += `*Horário Agendado:* ${deliveryTime}\n\n`;
    message += `*Forma de Pagamento:* ${paymentMethod}\n`;

    if (paymentMethod === 'Dinheiro') {
      message += `*Troco:* ${changeValue || 'Não informado'}\n`;
    }

    // Abertura do WhatsApp
    const whatsappUrl = `https://wa.me/${SEU_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  });
});