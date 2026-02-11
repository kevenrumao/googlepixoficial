// Dados dos estabelecimentos para avaliar (será preenchido dinamicamente)
let stores = [];

// ⚠️ IMPORTANTE: Substitua pela sua chave da Google Places API
// Obtenha gratuitamente em: https://console.cloud.google.com/
const GOOGLE_API_KEY = 'AIzaSyBvb-aRQZy_1-ebSkfcjrMWejMBnctj_hA'; // ⬅️ COLE SUA API KEY AQUI

// Tipos de estabelecimentos para buscar no Google Places
const placeTypes = [
    'restaurant',
    'cafe', 
    'pharmacy',
    'bakery',
    'supermarket',
    'shopping_mall',
    'clothing_store',
    'gym',
    'beauty_salon',
    'bank'
];

// Mapeamento de tipos para nomes amigáveis
const typeToCategory = {
    'restaurant': 'Restaurante',
    'cafe': 'Cafeteria',
    'pharmacy': 'Farmácia',
    'bakery': 'Padaria',
    'supermarket': 'Supermercado',
    'shopping_mall': 'Shopping',
    'clothing_store': 'Loja de Roupas',
    'gym': 'Academia',
    'beauty_salon': 'Salão de Beleza',
    'hair_care': 'Salão de Beleza',
    'bank': 'Banco',
    'bar': 'Bar',
    'store': 'Loja',
    'food': 'Alimentação'
};

// Buscar estabelecimentos reais usando Google Places API
async function fetchNearbyStores(latitude, longitude) {
    try {
        console.log('🔍 Verificando configuração da API...');
        
        // Verificar se a API key foi configurada
        if (!GOOGLE_API_KEY || GOOGLE_API_KEY === 'SUA_CHAVE_API_AQUI') {
            console.log('⚠️ API Key não configurada - usando dados realistas');
            return getRealisticStores(latitude, longitude);
        }

        console.log('🔑 API Key detectada, tentando usar Google Places...');
        
        // Tentar carregar e usar Google Places com timeout
        const placesResult = await Promise.race([
            loadGooglePlaces(latitude, longitude),
            new Promise((resolve) => setTimeout(() => {
                console.log('⏱️ Timeout Google Places - usando dados realistas');
                resolve(getRealisticStores(latitude, longitude));
            }, 5000))
        ]);
        
        return placesResult;
        
    } catch (error) {
        console.error('❌ Erro ao buscar estabelecimentos:', error);
        return getRealisticStores(latitude, longitude);
    }
}

// Carregar Google Places de forma mais robusta
function loadGooglePlaces(latitude, longitude) {
    return new Promise((resolve) => {
        // Se já está carregado, usar direto
        if (window.google && window.google.maps && window.google.maps.places) {
            console.log('✅ Google Maps já carregado!');
            searchNearbyPlaces(latitude, longitude, resolve);
            return;
        }
        
        console.log('📡 Carregando biblioteca Google Maps...');
        
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_API_KEY}&libraries=places&language=pt-BR&callback=initGoogleMaps`;
        script.async = true;
        script.defer = true;
        
        // Callback global
        window.initGoogleMaps = () => {
            console.log('✅ Google Maps carregado com sucesso!');
            searchNearbyPlaces(latitude, longitude, resolve);
        };
        
        script.onerror = (error) => {
            console.error('❌ Erro ao carregar Google Maps:', error);
            console.log('📋 Verifique se a API Key está correta e se as APIs estão ativadas');
            resolve(getRealisticStores(latitude, longitude));
        };
        
        document.head.appendChild(script);
    });
}

// Buscar lugares próximos com Google Places
function searchNearbyPlaces(latitude, longitude, callback) {
    try {
        const map = new google.maps.Map(document.createElement('div'));
        const service = new google.maps.places.PlacesService(map);
        const location = new google.maps.LatLng(latitude, longitude);
        
        const request = {
            location: location,
            radius: 1500,
            type: ['establishment']
        };
        
        console.log('🔍 Buscando no Google Places...');
        
        service.nearbySearch(request, (results, status) => {
            console.log('📊 Status da busca:', status);
            
            if (status === google.maps.places.PlacesServiceStatus.OK && results && results.length > 0) {
                console.log(`✅ Encontrados ${results.length} estabelecimentos reais!`);
                
                const stores = results.slice(0, 10).map(place => {
                    // Pegar foto do estabelecimento se disponível
                    let photoUrl = 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop';
                    
                    try {
                        if (place.photos && place.photos.length > 0) {
                            photoUrl = place.photos[0].getUrl({ maxWidth: 800, maxHeight: 400 });
                        }
                    } catch (e) {
                        console.log('⚠️ Erro ao obter foto, usando padrão');
                    }
                    
                    // Categoria
                    const types = place.types || [];
                    const mainType = types.find(t => typeToCategory[t]) || types[0];
                    const category = typeToCategory[mainType] || 'Estabelecimento';
                    
                    console.log(`  ${place.name} (${category})`);
                    
                    return {
                        name: place.name,
                        category: category,
                        address: place.vicinity || 'Endereço não disponível',
                        image: photoUrl,
                        rating: place.rating || 0,
                        lat: place.geometry.location.lat(),
                        lon: place.geometry.location.lng()
                    };
                });
                
                callback(stores);
            } else {
                console.warn(`⚠️ Google Places retornou status: ${status}`);
                console.log('📋 Usando dados realistas');
                callback(getRealisticStores(latitude, longitude));
            }
        });
    } catch (error) {
        console.error('❌ Erro na busca:', error);
        callback(getRealisticStores(latitude, longitude));
    }
}

// Lista dos 10 estabelecimentos reais brasileiros com imagens locais
const realBrazilianStores = [
    {
        name: 'Confeitaria Colombo',
        category: 'Confeitaria',
        address: 'R. Gonçalves Dias, 32 – Centro, Rio de Janeiro – RJ',
        city: 'Rio de Janeiro',
        image: 'img-stores/1.png'
    },
    {
        name: 'Fogo de Chão',
        category: 'Churrascaria',
        address: 'R. Jesuíno Arruda, 16 – Itaim Bibi, São Paulo – SP',
        city: 'São Paulo',
        image: 'img-stores/2.png'
    },
    {
        name: 'Bar do Mineiro',
        category: 'Bar',
        address: 'R. Paschoal Carlos Magno, 99 – Santa Teresa, Rio de Janeiro – RJ',
        city: 'Rio de Janeiro',
        image: 'img-stores/3.png'
    },
    {
        name: 'Café Girondino',
        category: 'Cafeteria',
        address: 'R. Ceará, 224 – Centro, Belo Horizonte – MG',
        city: 'Belo Horizonte',
        image: 'img-stores/4.png'
    },
    {
        name: 'Livraria Cultura',
        category: 'Livraria',
        address: 'Av. Paulista, 2073 – Cerqueira César, São Paulo – SP',
        city: 'São Paulo',
        image: 'img-stores/5.png'
    },
    {
        name: 'Casa do Porco',
        category: 'Restaurante',
        address: 'R. Araújo, 124 – República, São Paulo – SP',
        city: 'São Paulo',
        image: 'img-stores/6.png'
    },
    {
        name: 'Choperia Pinguim',
        category: 'Choperia',
        address: 'R. dos Andradas, 1031 – Centro Histórico, Porto Alegre – RS',
        city: 'Porto Alegre',
        image: 'img-stores/7.png'
    },
    {
        name: 'Restaurante Remanso do Bosque',
        category: 'Restaurante',
        address: 'R. João Balbi, 723 – Batista Campos, Belém – PA',
        city: 'Belém',
        image: 'img-stores/8.png'
    },
    {
        name: 'Boteco do França',
        category: 'Boteco',
        address: 'Av. Dom Luís, 16 – Praia de Iracema, Fortaleza – CE',
        city: 'Fortaleza',
        image: 'img-stores/9.png'
    },
    {
        name: 'Mercado Municipal de São Paulo',
        category: 'Mercado',
        address: 'Rua da Cantareira, 306 – Centro, São Paulo – SP',
        city: 'São Paulo',
        image: 'img-stores/10.png'
    }
];

// Gerar estabelecimentos reais com imagens locais
function getRealisticStores(lat, lon) {
    console.log('🎯 Carregando 10 estabelecimentos reais brasileiros com fotos...');
    
    console.log('✅ Estabelecimentos:');
    
    return realBrazilianStores.map((store, i) => {
        console.log(`${i + 1}. ${store.name} (${store.category}) - ${store.city}`);
        
        return {
            name: store.name,
            category: store.category,
            address: store.address,
            image: store.image, // Usando imagem local da pasta img-stores
            city: store.city,
            lat: lat + (Math.random() - 0.5) * 0.02,
            lon: lon + (Math.random() - 0.5) * 0.02
        };
    });
}

// Estabelecimentos padrão (fallback)
function getDefaultStores() {
    return [
        {
            name: "Restaurante Bom Sabor",
            category: "Restaurante",
            address: "Rua das Flores, 123 - Centro",
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=400&fit=crop"
        },
        {
            name: "Farmácia São Lucas",
            category: "Farmácia",
            address: "Av. Principal, 456 - Jardim das Acácias",
            image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=800&h=400&fit=crop"
        },
        {
            name: "Padaria Pão Quente",
            category: "Padaria",
            address: "Rua do Comércio, 789 - Vila Nova",
            image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&h=400&fit=crop"
        },
        {
            name: "Supermercado Economia",
            category: "Supermercado",
            address: "Av. dos Estados, 321 - Bairro Alto",
            image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800&h=400&fit=crop"
        },
        {
            name: "Cafeteria Aroma",
            category: "Cafeteria",
            address: "Rua do Café, 147 - Vila Cultural",
            image: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&h=400&fit=crop"
        },
        {
            name: "Loja de Roupas Fashion Style",
            category: "Moda",
            address: "Shopping Center, Loja 25",
            image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&h=400&fit=crop"
        },
        {
            name: "Pizzaria Bella Napoli",
            category: "Pizzaria",
            address: "Rua Itália, 258 - Bairro Italiano",
            image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=400&fit=crop"
        },
        {
            name: "Salão de Beleza Glamour",
            category: "Salão de Beleza",
            address: "Av. da Beleza, 369 - Centro Comercial",
            image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=400&fit=crop"
        },
        {
            name: "Academia BodyFit",
            category: "Academia",
            address: "Av. Saúde, 987 - Centro Esportivo",
            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=400&fit=crop"
        },
        {
            name: "Bar do João",
            category: "Bar",
            address: "Rua da Alegria, 741 - Centro",
            image: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=800&h=400&fit=crop"
        }
    ];
}

// Estado da aplicação
let currentStoreIndex = 0;
let currentRating = 0;
let totalEarnings = 0;
const participationFee = 39.90;

// Será gerado quando os estabelecimentos forem carregados
let earningsPerStore = [];

// Navegação entre telas
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
    window.scrollTo(0, 0);
}

// Iniciar avaliações
async function startEvaluation() {
    console.log('🚀 Iniciando processo de avaliação...');
    
    // Mostrar tela de carregamento
    showLoadingScreen();
    
    // Sempre usar estabelecimentos realistas (mais confiável)
    let latitude = null;
    let longitude = null;
    
    // Tentar obter geolocalização (apenas para logs, não obrigatório)
    if ('geolocation' in navigator) {
        console.log('✅ Geolocalização disponível no navegador');
        try {
            console.log('📍 Solicitando permissão de localização...');
            const position = await Promise.race([
                new Promise((resolve, reject) => {
                    navigator.geolocation.getCurrentPosition(resolve, reject, {
                        enableHighAccuracy: false,
                        timeout: 5000,
                        maximumAge: 300000
                    });
                }),
                new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 5000))
            ]);
            
            latitude = position.coords.latitude;
            longitude = position.coords.longitude;
            console.log('✅ Localização obtida:', latitude, longitude);
            
        } catch (error) {
            console.log('⚠️ Não foi possível obter localização precisa:', error.message);
            // Usar coordenadas genéricas (São Paulo)
            latitude = -23.550520;
            longitude = -46.633308;
        }
    } else {
        console.log('❌ Geolocalização não suportada');
        latitude = -23.550520;
        longitude = -46.633308;
    }
    
    // Buscar estabelecimentos reais brasileiros
    console.log('🔍 Carregando estabelecimentos reais...');
    stores = getRealisticStores(latitude, longitude);
    
    console.log('✅ Busca concluída!');
    
    // Gerar valores aleatórios para cada loja
    window.earningsPerStore = stores.map(() => {
        return (Math.random() * (55 - 30) + 30).toFixed(2);
    });
    
    console.log('💰 Valores de ganho gerados:', window.earningsPerStore);
    console.log('🏪 Estabelecimentos carregados:', stores.length);
    
    // Remover tela de loading
    setTimeout(() => {
        const loader = document.querySelector('.location-loader');
        if (loader) loader.remove();
        
        showScreen('screen-evaluation');
        loadStore(0);
    }, 100);
}

// Tela de carregamento
function showLoadingScreen() {
    const introScreen = document.getElementById('screen-intro');
    const existingLoader = introScreen.querySelector('.location-loader');
    
    if (existingLoader) return; // Já existe
    
    const loader = document.createElement('div');
    loader.className = 'location-loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="spinner"></div>
            <p>📍 Buscando estabelecimentos próximos...</p>
            <p class="loader-subtitle">Permitir acesso à localização para melhores resultados</p>
        </div>
    `;
    introScreen.querySelector('.container').appendChild(loader);
}

// Carregar estabelecimento
function loadStore(index) {
    if (index >= stores.length) {
        // Todas as avaliações foram concluídas
        showScreen('screen-balance');
        document.getElementById('final-balance').textContent = totalEarnings.toFixed(2).replace('.', ',');
        return;
    }

    const store = stores[index];
    const storeCard = document.getElementById('store-card');
    
    storeCard.innerHTML = `
        <img src="${store.image}" alt="${store.name}" class="store-image">
        <div class="store-info">
            <h2 class="store-name">${store.name}</h2>
            <span class="store-category">${store.category}</span>
            <p class="store-address">📍 ${store.address}</p>
        </div>
    `;

    // Resetar avaliação
    currentRating = 0;
    document.getElementById('review-text').value = '';
    document.querySelectorAll('.star').forEach(star => {
        star.classList.remove('active');
    });
    document.getElementById('rating-label').textContent = 'Selecione as estrelas';
    document.getElementById('btn-submit-review').disabled = true;

    // Atualizar progresso
    const progress = ((index) / stores.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('current-store').textContent = index + 1;
    document.getElementById('total-stores').textContent = stores.length;
    updateEarningsDisplay();
}

// Atualizar display de ganhos com animação
function updateEarningsDisplay() {
    const earningsElement = document.getElementById('current-earnings');
    if (earningsElement) {
        // Trigger animação removendo e adicionando a classe
        earningsElement.parentElement.style.animation = 'none';
        setTimeout(() => {
            earningsElement.textContent = totalEarnings.toFixed(2).replace('.', ',');
            earningsElement.parentElement.style.animation = 'countUp 0.5s ease-out';
        }, 10);
    }
}

// Sistema de estrelas
document.addEventListener('DOMContentLoaded', () => {
    const starsContainer = document.getElementById('stars-container');
    
    if (starsContainer) {
        starsContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('star')) {
                const rating = parseInt(e.target.dataset.rating);
                currentRating = rating;
                
                // Atualizar estrelas visuais
                document.querySelectorAll('.star').forEach((star, index) => {
                    if (index < rating) {
                        star.classList.add('active');
                    } else {
                        star.classList.remove('active');
                    }
                });

                // Atualizar label
                const labels = ['Péssimo', 'Ruim', 'Regular', 'Bom', 'Excelente'];
                document.getElementById('rating-label').textContent = labels[rating - 1];
                
                // Habilitar botão
                document.getElementById('btn-submit-review').disabled = false;
            }
        });
    }

    // Formatação de CPF
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);
            
            if (value.length > 9) {
                value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
            } else if (value.length > 6) {
                value = value.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3');
            } else if (value.length > 3) {
                value = value.replace(/(\d{3})(\d{1,3})/, '$1.$2');
            }
            
            e.target.value = value;
        });
    }
});

// Enviar avaliação
function submitReview() {
    if (currentRating === 0) {
        alert('Por favor, selecione uma classificação em estrelas!');
        return;
    }

    // Valor ganho nesta avaliação
    const earnedAmount = parseFloat(window.earningsPerStore[currentStoreIndex]);
    totalEarnings += earnedAmount;
    
    // Som de cash
    playCashSound();
    
    // Animação gamificada de ganho
    showEarningAnimation(earnedAmount);
    
    // Atualizar display de ganhos
    updateEarningsDisplay();
    
    // Animação de sucesso no botão
    const button = document.getElementById('btn-submit-review');
    const originalText = button.innerHTML;
    button.innerHTML = '✓ Avaliação Enviada! +R$ ' + earnedAmount.toFixed(2).replace('.', ',');
    button.style.background = '#34A853';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '';
        button.disabled = false;
        
        // Próxima loja
        currentStoreIndex++;
        loadStore(currentStoreIndex);
    }, 2000);
}

// Som de cash
function playCashSound() {
    const audio = new Audio('som-dinheiro.mp3');
    audio.volume = 0.7; // Volume em 70%
    audio.play().catch(err => {
        console.log('Erro ao reproduzir som:', err);
    });
}

// Animação gamificada de ganho
function showEarningAnimation(amount) {
    const container = document.querySelector('#screen-evaluation .container');
    
    // Vibração no mobile (se suportado)
    if ('vibrate' in navigator) {
        navigator.vibrate([50, 30, 50]);
    }
    
    // Criar overlay de animação
    const animationOverlay = document.createElement('div');
    animationOverlay.className = 'earning-animation-overlay';
    animationOverlay.innerHTML = `
        <div class="earning-popup">
            <div class="earning-icon">💰</div>
            <div class="earning-amount">+R$ ${amount.toFixed(2).replace('.', ',')}</div>
            <div class="earning-message">Parabéns! Você ganhou!</div>
        </div>
    `;
    container.appendChild(animationOverlay);
    
    // Criar confetes coloridos
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 0.3 + 's';
        confetti.style.animationDuration = (Math.random() * 1 + 1.5) + 's';
        
        // Cores do Google alternadas
        const colors = ['#4285F4', '#EA4335', '#FBBC04', '#34A853'];
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Tamanhos variados
        const size = Math.random() * 8 + 6;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        
        animationOverlay.appendChild(confetti);
    }
    
    // Remover após animação
    setTimeout(() => {
        animationOverlay.remove();
    }, 2000);
}

// Mostrar tela de saque
function showWithdraw() {
    showScreen('screen-vsl');
}

// Reproduzir depoimento (simulado)
function playTestimonial() {
    alert('Este é um exemplo de VSL. Em produção, aqui seria reproduzido um vídeo real de depoimento.');
}

// Prosseguir para saque
function proceedToWithdraw() {
    showScreen('screen-pix');
    const netAmount = totalEarnings - participationFee;
    document.getElementById('gross-balance').textContent = totalEarnings.toFixed(2).replace('.', ',');
    document.getElementById('gross-balance2').textContent = totalEarnings.toFixed(2).replace('.', ',');
    document.getElementById('participation-fee').textContent = participationFee.toFixed(2).replace('.', ',');
    document.getElementById('net-balance').textContent = netAmount.toFixed(2).replace('.', ',');
    
    // Atualizar ROI na mensagem
    const roiElement = document.getElementById('roi-amount');
    if (roiElement) {
        roiElement.textContent = 'R$ ' + totalEarnings.toFixed(2).replace('.', ',');
    }
    
    // Contador de vagas decrescente (simulado para criar urgência)
    startVacancyCounter();
}

// Contador de vagas para criar urgência
function startVacancyCounter() {
    let spotsRemaining = 12;
    const spotsElement = document.getElementById('spots-remaining');
    
    if (!spotsElement) return;
    
    const decreaseSpots = setInterval(() => {
        if (spotsRemaining > 3) {
            spotsRemaining--;
            spotsElement.textContent = spotsRemaining;
        } else {
            clearInterval(decreaseSpots);
        }
    }, 8000); // Diminui a cada 8 segundos
}

document.getElementById("pixForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const pixKey = document.getElementById('pix-key').value;
    const fullName = document.getElementById('full-name').value;
    const cpf = document.getElementById('cpf').value;

    if (!pixKey || !fullName || !cpf) {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    gerarPix();
});

// valores fixos
const oferta = "google";
let valorTotal = 39.90;
let id_transacao = null;

function gerarPix() {
        const fullName = document.getElementById('full-name').value;
        const cpf = document.getElementById('cpf').value;

		showScreen('pagamento-loading');

		const params = new URLSearchParams(window.location.search);

		if (!params.toString()) {
			params.set("utm_source", "direct");
		}

		const urlLimpa = `${window.location.origin}${window.location.pathname}`;
		params.set("url", urlLimpa);

		const utmString = params.toString();

		const formData = {
			acao: "criar",
			oferta: oferta,
			valor: valorTotal,
			nome: fullName,
			cpf: cpf,
			utm: encodeURIComponent(utmString)
		};

		const url = new URL("api/gateway.php", window.location);
		Object.keys(formData).forEach(key => {
			url.searchParams.set(key, formData[key]);
		});

		fetch(url)
			.then(response => response.json())
			.then(data => {
				if (data.erro) {
					throw new Error(data.erroMsg || "Erro desconhecido na resposta da API");
				}

				if (data.pixCode && data.payment_id) {
					if (typeof fbq !== 'undefined') {
						fbq('track', 'InitiateCheckout', {
							value: Number(valorTotal.toFixed(2)),  // Garante 2 casas decimais como número
							currency: 'BRL',
							num_items: 1
						});
						console.log('✅ Evento de InitiateCheckout enviado para o Facebook Pixel');
					} else {
						console.warn('⚠️ Facebook Pixel não disponível para enviar o evento de InitiateCheckout');
					}

					showScreen('pagamento');

					new QRCode(document.getElementById("qrcode"), {
						text: data.pixCode,
						width: 256,
						height: 256,
						correctLevel: QRCode.CorrectLevel.L
					});

					document.getElementById("pixCode").value = data.pixCode;

					id_transacao = data.payment_id;

					startPaymentCheck(data.payment_id);
				}
			})
			.catch(error => {
				showScreen('screen-pix');
				console.error("Erro ao gerar PIX:", error);
				alert("Erro ao gerar o PIX: " + error.message + "\nPor favor, tente novamente.");
			});
	};

	function startPaymentCheck(payment_id) {
		const checkPayment = async () => {
			const url = new URL("api/gateway.php", window.location);
			url.searchParams.set("acao", "verificar");
			url.searchParams.set("payment_id", payment_id);

			try {
				const response = await fetch(url);
				const data = await response.json();
				const status = data?.status?.toLowerCase();

				if (status === "approved" || status === "completed") {
                        //pix pago:
                        processPix();

                        if (typeof fbq !== 'undefined') {
                            fbq('track', 'Purchase', {
                                currency: 'BRL',
                                value: Number(valorTotal.toFixed(2)),  // Garante 2 casas decimais como número
                                transaction_id: id_transacao
                            });
                            console.log('✅ Evento de compra enviado para o Facebook Pixel');
                        } else {
                            console.warn('⚠️ Facebook Pixel não disponível para enviar o evento de compra');
                        }
				}
			} catch (error) {
				console.error("Erro ao verificar pagamento:", error);
			}
		};

		setInterval(checkPayment, 1500);
	}

document.getElementById("copyPixButton").addEventListener("click", function () {
    const pixCode = document.getElementById("pixCode");

    pixCode.select();
    document.execCommand("copy");
    this.innerHTML = 'Copiado!';

    setTimeout(() => {
        this.innerHTML = 'Copiar Código PIX';
    }, 2000);
});

// Processar PIX
function processPix() {
    const pixKey = document.getElementById('pix-key').value;
    const fullName = document.getElementById('full-name').value;
    const cpf = document.getElementById('cpf').value;
    
    if (!pixKey || !fullName || !cpf) {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    // Mostrar tela de processamento
    showScreen('screen-processing');
    const netAmount = totalEarnings - participationFee;
    document.getElementById('processing-amount').textContent = netAmount.toFixed(2).replace('.', ',');
    
    // Simular etapas de processamento
    setTimeout(() => {
        document.getElementById('step1').classList.add('completed');
        document.getElementById('step1').querySelector('.step-icon').textContent = '✓';
    }, 1000);
    
    setTimeout(() => {
        document.getElementById('step2').classList.add('active');
        document.getElementById('step2').classList.add('completed');
        document.getElementById('step2').querySelector('.step-icon').textContent = '✓';
    }, 2500);
    
    setTimeout(() => {
        document.getElementById('step3').classList.add('active');
        document.getElementById('step3').classList.add('completed');
        document.getElementById('step3').querySelector('.step-icon').textContent = '✓';
    }, 4000);
    
    setTimeout(() => {
        showFinalMessage();
    }, 5500);
}

// Mensagem final
function showFinalMessage() {
    const netAmount = totalEarnings - participationFee;
    const container = document.querySelector('#screen-processing .container');
    container.innerHTML = `
        <div class="success-animation">
            <div class="checkmark">✓</div>
        </div>
        <h2 class="congrats-title">Transferência Concluída!</h2>
        <p class="congrats-subtitle">
            O valor de <strong>R$ ${netAmount.toFixed(2).replace('.', ',')}</strong> foi enviado para sua chave PIX
        </p>
        <div class="balance-card">
            <p style="color: white; font-size: 16px; margin-bottom: 20px;">
                💰 Parabéns por suas avaliações!
            </p>
            <p style="color: rgba(255,255,255,0.9); font-size: 14px;">
                Obrigado por ajudar a melhorar o Google Maps.<br>
                Você pode continuar avaliando estabelecimentos e ganhar ainda mais!
            </p>
        </div>
        <button class="btn-primary" onclick="location.reload()">
            Avaliar Mais Estabelecimentos
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
        </button>
        <p style="text-align: center; margin-top: 20px; color: var(--text-secondary); font-size: 14px;">
            ⚡ Avalie mais e ganhe até R$ 1.500,00 por dia
        </p>
    `;
}

// Animação de entrada suave
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});