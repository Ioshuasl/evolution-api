
# Evolution API

Aplicação com funções flexíveis e configuradas para consumir a Evolution API


## Funcionalidades

- Função para envio de mensagens no whatsapp
- Checagem de todas as instâncias
- Conexão das instâncias através de qrcode


## Estrutura de pastas

```
└── 📁evolution-api
    └── 📁src
        └── 📁functions
    └── 📁Instances
        └── 📁fetchInstances
            ├── fetchInstances.js
        └── 📁InstanceConnect
            ├── instanceConect.js
    └── 📁sendMessage
        └── sendMessageWhatsapp.js
    ├── .env
    ├── .gitignore
    ├── index.js
    ├── package-lock.json
    ├── package.json
    └── README.md
```
## Variáveis de Ambiente

Você precisa configurar o arquivo .env da seguinte forma

### Url da sua Evolution API
```
EVOLUTION_API_URL
```
### Nome da sua instância
```
EVOLUTION_INSTANCE_NAME
```
### API Key do Evolution API, essa chave vc encontra no momento em que você instancia sua evolution api
```
EVOLUTION_API_KEY
```


## Instalação

git clone desse repositório

```bash
  cd evolution-api
  npm install
```

para baixar as bibliotecas e dependências
## Autores

- [@Ioshuasl](https://www.github.com/ioshuasl)

