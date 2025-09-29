// Array de compras 
        let cart = [];
        let total = 0;

        const orderItemsContainer = document.getElementById('order-items');
        const totalElement = document.getElementById('total');
        const paymentOptions = document.querySelectorAll('input[name="payment"]');
        const cashSection = document.getElementById('cash-section');
        const calculateChangeButton = document.getElementById('calculate-change');
        const changeResultElement = document.getElementById('change-result');
        const finalizeOrderButton = document.getElementById('finalize-order');

        // Formatar preço em reais
        function formatPrice(price) {
            return new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            }).format(price);
        }

        // Adicionar item ao carrinho - podendo ser mais de uma unidade do mesmo item, ou várias unidades de itens diferentes
        document.querySelectorAll('.add-btn').forEach(button => {
            button.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                const name = this.getAttribute('data-name');
                const price = parseFloat(this.getAttribute('data-price'));
                
                // Verificar se já tem o item no carrinho
                const existingItem = cart.find(item => item.id === id);
                
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({
                        id,
                        name,
                        price,
                        quantity: 1
                    });
                }
                
                updateOrder();
            });
        });

        // Atualizar pedido
        function updateOrder() {
            orderItemsContainer.innerHTML = '';
            total = 0;
            
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const orderItem = document.createElement('div');
                orderItem.className = 'order-item';
                orderItem.innerHTML = `
                    <span>${item.name} (${item.quantity}x)</span>
                    <span>${formatPrice(itemTotal)} 
                        <button class="remove-btn" data-id="${item.id}">✕</button>
                    </span>
                `;
                
                orderItemsContainer.appendChild(orderItem);
            });
            
            document.querySelectorAll('.remove-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const id = this.getAttribute('data-id');
                    cart = cart.filter(item => item.id !== id);
                    updateOrder();
                });
            });
            
            totalElement.textContent = `Total: ${formatPrice(total)}`;
        }

        // Alternar entre métodos de pagamento
        paymentOptions.forEach(option => {
            option.addEventListener('change', function() {
                if (this.value === 'cash') {
                    cashSection.style.display = 'block';
                } else {
                    cashSection.style.display = 'none';
                }
            });
        });

        // Calcular troco
        calculateChangeButton.addEventListener('click', function() {
            const cashReceived = parseFloat(document.getElementById('cash-received').value);
            
            if (isNaN(cashReceived) || cashReceived < total) {
                changeResultElement.textContent = 'Valor insuficiente para pagar o pedido.';
                changeResultElement.style.backgroundColor = '#f8d7da';
                changeResultElement.style.color = '#721c24';
                return;
            }
            
            const change = cashReceived - total;
            changeResultElement.textContent = `Troco: ${formatPrice(change)}`;
            changeResultElement.style.backgroundColor = '#d1ecf1';
            changeResultElement.style.color = '#0c5460';
        });

        // Finalizar pedido
        finalizeOrderButton.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Seu carrinho está vazio. Adicione itens antes de finalizar o pedido.');
                return;
            }
            
            const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
            
            if (paymentMethod === 'cash') {
                const cashReceived = parseFloat(document.getElementById('cash-received').value);
                
                if (isNaN(cashReceived) || cashReceived < total) {
                    alert('Para pagamento em dinheiro, informe um valor igual ou superior ao total do pedido.');
                    return;
                }
            }
            
            // Alerta de simulação de processamento do pedido - isso se faz importante para que o usuário saiba que o pedido foi finalizado (feedback para o usuário)
            alert(`Pedido finalizado com sucesso!\nTotal: ${formatPrice(total)}\nMétodo de pagamento: ${paymentMethod === 'card' ? 'Cartão' : 'Dinheiro'}`);
            
            // Limpar carrinho
            cart = [];
            updateOrder();
            
            // Limpar campos de pagamento em dinheiro
            document.getElementById('cash-received').value = '';
            changeResultElement.textContent = '';
        });