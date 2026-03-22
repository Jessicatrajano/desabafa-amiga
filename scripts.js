// elementos da página
let botao = document.querySelector(".botao-gerar")
let caixaTexto = document.querySelector(".caixa-texto")
let resposta = document.querySelector(".resposta")
const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY;
let endereco = "https://api.groq.com/openai/v1/chat/completions"




// resposta ao clicar

async function gerarCodigo() {
console.log("clicou")
let textoUsuario = caixaTexto.value



    let respostaAPI = await fetch(endereco, {
        method: "POST",
        headers: {
           "Content-Type": "application/json",
           "Authorization": "Bearer " + chave
        },
        body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            max_tokens: 200,
            messages: [{
                role: "system",
                content: "Você é uma amiga empática que conversa com mulheres que querem desabafar."
            },
            {
                role: "user",
                content: textoUsuario
            } ]

        })
    })

let dados = await respostaAPI.json()
console.log(dados)
let resultado = dados.choices[0].message.content.trim()
resposta.innerText = resultado


}
botao.addEventListener("click", gerarCodigo)
