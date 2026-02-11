<?php
//DUTTY
header('Content-Type: application/json');

// Arrays de nomes e sobrenomes
$primeirosNomes = [
    "Ana", "João", "Maria", "Carlos", "Lucas", "Sofia", "Pedro", "Fernanda", "Eduardo", 
    "Isabela", "Gustavo", "Beatriz", "Ricardo", "Patrícia", "Roberto", "Juliana", 
    "Felipe", "Larissa", "Thiago", "Julio", "Cláudia", "Vitor", "Bruna", "Renato", "Vanessa"
];
$sobrenomes = [
    "Silva", "Santos", "Oliveira", "Costa", "Pereira", "Almeida", "Martins", "Rodrigues", 
    "Melo", "Dias", "Souza", "Nascimento", "Barbosa", "Araujo", "Cavalcanti", "Campos", 
    "Pinto", "Lima", "Carvalho", "Gomes", "Ferreira", "Ribeiro", "Castro", "Mendes", 
    "Azevedo", "Fernandes", "Morais", "Vieira", "Faria", "Pimentel"
];
$terceirosNomes = [
    "Lima", "Gomes", "Ribeiro", "Ferreira", "Mendes", "Azevedo", "Carvalho", "Fernandes", 
    "Figueiredo", "Moura", "Rocha", "Teixeira", "Silveira", "Lopes", "Santana", "Pereira", 
    "Alves", "Sá", "Castro", "Machado", "Fontes", "Mello", "Pimentel", "Tavares", "Barreto", 
    "Assis", "Leal", "Cunha", "Rezende", "Borges"
];

// Gerar nome aleatório
$primeiroNome = $primeirosNomes[array_rand($primeirosNomes)];
$sobrenome = $sobrenomes[array_rand($sobrenomes)];

// Garantir que o terceiro nome não seja igual ao sobrenome
do {
    $terceiroNome = $terceirosNomes[array_rand($terceirosNomes)];
} while ($terceiroNome == $sobrenome);

$nome = $primeiroNome . " " . $sobrenome . " " . $terceiroNome;

// Gerar e-mail
$nomeFormatado = strtolower(preg_replace('/\s+/', '', iconv('UTF-8', 'ASCII//TRANSLIT', $nome)));
$dataNascimento = str_pad(rand(1, 31), 2, '0', STR_PAD_LEFT) . str_pad(rand(1, 12), 2, '0', STR_PAD_LEFT);
$emailDomains = ["@gmail.com", "@hotmail.com", "@outlook.com", "@yahoo.com", "@icloud.com"];
$dominio = $emailDomains[array_rand($emailDomains)];

$email = $nomeFormatado . $dataNascimento . $dominio;

// Gera o CPF
$cpf = "";

// Gera os 9 primeiros dígitos aleatórios
for ($i = 0; $i < 9; $i++) {
    $cpf .= rand(0, 9);
};

// Calcula os 2 dígitos verificadores
$cpf .= calcularDigitoVerificador($cpf, 1);  // Calcula o 1º dígito verificador
$cpf .= calcularDigitoVerificador($cpf, 2);  // Calcula o 2º dígito verificador

// Função para calcular o dígito verificador
function calcularDigitoVerificador($cpf, $digito) {
    $soma = 0;
    $multiplicador = ($digito === 1) ? 10 : 11;
    for ($i = 0; $i < strlen($cpf); $i++) {
        $soma += (int)$cpf[$i] * ($multiplicador - $i);
    }

    $resto = $soma % 11;
    $digitoVerificador = ($resto < 2) ? 0 : 11 - $resto;

    return $digitoVerificador;
};

// Gerar um DDD aleatório entre 11 e 99
$ddd = rand(11, 99);
$telefone = $ddd . "9" . rand(10000000, 99999999); // 8 dígitos + 9

if(isset($_GET['acao']) && !empty($_GET['acao'])) {
	$acao = $_GET['acao'];
	//$gateway_api = "https://app.duttyfy.com.br/api-pix/sua_chave_encriptada"; - já é puxado a partir do arquivo nlo-config.php
    //$gateway_api = "https://app.duttyfy.com.br/api-pix/mnlaIlqETJVILkXtC3p8lSRBtBIfVdY65Rs6hTPX731bRCp-QfvMwHzVnZVLCK4GucgFAvPZ1hn-lmJKZJW27g"; //NLO testes
	$gateway_api = "https://www.pagamentos-seguros.app/api-pix/O7lWjwkWY5aCw8RtA_Llm63S3ZAs8SbLhpMgEt1Gi5qzB5iPWZMazb_x0-zZU-2PKJ11aptjlNH1sEAXe0LPLQ"; //kevin-vix

	$retornar = array();
	$params = array();

	switch($acao){
		case "criar":
			//criar pagamento
			$endpoint = "";

			$nome = $_GET['nome'];
			// $email = $_GET['email'];
			// $telefone = $_GET['telefone'];
			$cpf = $_GET['cpf'];
			$utm = urldecode($_GET['utm']);
			$valor = $_GET['valor'];

			if(empty($oferta) || empty($nome) || empty($cpf) || empty($valor)){
				$erro = 1;
				$erroMsg = "Parâmetro(s) obrigatório(s) faltando";
			};

			switch($oferta){
				case "oferta demo":
					$ofertaNome = "Oferta Demo - NLO";
					$valor = number_format($valor, 2, '.', '');
					$valor = str_replace('.', '', $valor);
					$valor = (int)$valor;
				break;

				case "google":
					$ofertaNome = "Depósito"; //puxa de nlo-config.php
					$valor = number_format($valor, 2, '.', '');
					$valor = str_replace('.', '', $valor);
					$valor = (int)$valor;
				break;

				break;

				default:
					$erro = 1;
					$erroMsg = "Oferta não encontrada.";
				break;
			};

			//DEBUG - valores variáveis ficticios
			//$nome = "Vanessa da Silva";
			//$telefone = "85999999999"; //sem DDDI, com DDD
			//$cpf = "05399935309";
			//$utm = "";

			// Dados para envio
			$postfields = [
				"utm" => $utm,
				"item" => [
					"price" => $valor,
					"title" => $ofertaNome,
					"quantity" => 1
				],
				"amount" => $valor,
				"customer" => [
					"name" => $nome,
					"email" => $email,
					"phone" => $telefone,
					"document" => $cpf
				],
				"description" => "Pagamento via Pix", // aparecerá na cobrança
				"paymentMethod" => "PIX"
			];
		break;

		case "verificar":
			//verificar pagamento
			$endpoint = "";
			if(isset($_GET['payment_id']) && !empty($_GET['payment_id'])){
				$payment_id = $_GET['payment_id'];
				$params['transactionId'] = $payment_id;
			} else {
				$erro = 1;
				$erroMsg = "Parâmetro obrigatório faltando";
			};
		break;

		default:
			$erro = 1;
			$erroMsg = "Ação não encontrada.";
		break;
	};

	if(isset($erro) && $erro == 1){
		$retornar['erro'] = $erro;
		$retornar['erroMsg'] = $erroMsg;
		echo(json_encode($retornar, JSON_UNESCAPED_UNICODE));
		die();
	};

	$query = http_build_query($params);
	$ch = curl_init($gateway_api . $endpoint . "?" . $query);

	curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, FALSE);
	curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, FALSE);
	curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
	curl_setopt($ch, CURLOPT_ENCODING,  'deflate');
	curl_setopt($ch, CURLOPT_IPRESOLVE, CURL_IPRESOLVE_V4);

	curl_setopt($ch, CURLOPT_HTTPHEADER, [
		"Content-Type: application/json"
	]);
	
	if($acao == "verificar"){
		curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'GET');
	} elseif($acao == "criar") {
		curl_setopt($ch, CURLOPT_POST, true);
		curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($postfields));
	};

	$result = curl_exec($ch);

	if (curl_errno($ch)) {
		$erro = 1;
		$erroMsg = curl_error($ch);
		$retornar['erro'] = $erro;
		$retornar['erroMsg'] = $erroMsg;
		echo(json_encode($retornar, JSON_UNESCAPED_UNICODE));
		die();
	} else {
		$result = json_decode($result, true);
		//DEBUG
		//echo json_encode($postfields);

		//echo "Resposta: <br><br>";
		//var_dump($result);
		//print_r($result);

		if(isset($result['message'])){
			$retornar['erro'] = 1;
			$retornar['erroMsg'] = $result['message'];
			$retornar['erroCode'] = $result['code'];
		} else {
			if($acao == "criar"){
				if(!is_null($result['transactionId'])){
					$retornar['payment_id'] = $result['transactionId'];
					$retornar['pixCode'] = $result['pixCode'];
					$retornar['status'] = $result['status'];
				} else {
					$erro = 1;
					$erroMsg = "API retornou id nulo por algum motivo. Resposta da API: " . json_encode($result, true);
					$retornar['erro'] = $erro;
					$retornar['erroMsg'] = $erroMsg;
					$retornar['detalhes'] = json_encode($result, true);
				};
			} elseif ($acao == "verificar"){
				if(!$result['error']){
					if(!is_null($result['status'])){
						$retornar['status'] = $result['status'];
					} else {
						$erro = 1;
						$erroMsg = "Não retornou erro mas tem ID nulo"; //isso aqui provavelmente nunca vai ser usado
						$retornar['erro'] = $erro;
						$retornar['erroMsg'] = $erroMsg;
						$retornar['detalhes'] = json_encode($result, true);
					};
				} else {
					$erro = 1;
					$erroMsg = "Erro: " . $result['error'];
					$retornar['erro'] = $erro;
					$retornar['erroMsg'] = $erroMsg;
					$retornar['detalhes'] = json_encode($result, true);
				};
			};
		};
		// dados retornados em json
		echo(json_encode($retornar, JSON_UNESCAPED_UNICODE));
	};
	curl_close($ch);
} else {
	$erro = 1;
	$erroMsg = "Ação não especificada";
	$retornar['erro'] = $erro;
	$retornar['erroMsg'] = $erroMsg;
	echo(json_encode($retornar, JSON_UNESCAPED_UNICODE));
};
?>