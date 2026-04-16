# Habit Tracker Expo

Projeto base para a **1ª Verificação de Aprendizagem** da disciplina de Desenvolvimento Mobile — 2026.1.

## Sobre o projeto

Aplicativo de rastreamento de hábitos diários desenvolvido com **Expo + TypeScript**. Permite visualizar, marcar como concluídos e excluir hábitos.

## Estrutura

```
habit-tracker-expo/
├── App.tsx
├── src/
│   ├── components/
│   │   ├── HabitItem.tsx
│   │   ├── HabitList.tsx
│   │   └── StatsScreen.tsx
│   ├── styles/
│   │   └── global.ts
│   ├── types/
│   │   └── Habit.ts
│   └── utils/
│       └── handle-api.ts
├── assets/
├── app.json
└── package.json
```

## Como executar

```bash
npm install
npx expo start
```

> O app utiliza dados mockados automaticamente caso a API não esteja disponível.

## Entrega da prova

1. Faça um **fork** ou clone deste repositório para um repositório **privado** na sua conta GitHub.
2. Resolva os quesitos indicados pelos comentários `TODO` no código.
3. Adicione o usuário **`mr-costaalencar`** como colaborador do repositório privado.
4. Mantenha um histórico de commits evidenciando o progresso.

## Deploy com EAS

O **EAS (Expo Application Services)** permite compilar e publicar o aplicativo na nuvem sem precisar de ambiente nativo configurado localmente.

### Pré-requisitos

- Conta no [Expo](https://expo.dev)
- EAS CLI instalado globalmente:

```bash
npm install -g eas-cli
```

### Configuração inicial

```bash
eas login
eas build:configure
```

Isso cria o arquivo `eas.json` na raiz do projeto com os perfis de build (`development`, `preview` e `production`).

### Build para Android (APK/AAB)

```bash
# Gerar APK para testes internos
eas build --platform android --profile preview

# Gerar AAB para publicação na Play Store
eas build --platform android --profile production
```

### Build para iOS

```bash
eas build --platform ios --profile production
```

> Requer conta Apple Developer ativa.

### Publicar atualização OTA (Over-the-Air)

```bash
eas update --branch production --message "Descrição da atualização"
```

### Envio às lojas

```bash
# Google Play Store
eas submit --platform android

# Apple App Store
eas submit --platform ios
```

Para mais detalhes, consulte a [documentação oficial do EAS](https://docs.expo.dev/eas/).
