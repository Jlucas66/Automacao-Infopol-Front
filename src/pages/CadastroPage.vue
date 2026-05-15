<template>
  <q-page class="flex flex-center bg-login">
    <q-card class="q-pa-lg login-card" style="width: 450px; max-width: 90vw">
      <!-- Botão Voltar -->
      <div class="row q-mb-sm">
        <q-btn
          flat
          dense
          color="black"
          icon="arrow_back"
          label="Voltar para o Login"
          @click="voltarLogin"
        />
      </div>

      <q-tabs
        v-model="tab"
        dense
        class="text-black q-mb-md"
        active-color="primary"
        indicator-color="primary"
        align="justify"
        narrow-indicator
      >
        <q-tab name="cadastro" label="Automação" />
        <q-tab name="login" label="Login Cadastrador" />
      </q-tabs>

      <q-separator />

      <q-tab-panels v-model="tab" animated class="bg-transparent text-black">
        <!-- PAINEL DE CADASTRO -->
        <q-tab-panel name="cadastro" class="q-pa-none q-pt-md">
          <div class="row items-center q-mb-md">
            <q-avatar size="40px">
              <img src="/icons/image.png" />
            </q-avatar>
            <div class="q-ml-sm text-subtitle1 text-weight-bold">Automação de Cadastro</div>
          </div>

          <q-form @submit="cadastrar" greedy>
            <q-input
              filled
              v-model="nome"
              label="Nome"
              :rules="[(val) => !!val || 'Obrigatório']"
              class="q-mb-sm"
            />
            <q-input
              filled
              v-model="matricula"
              label="Matrícula"
              @update:model-value="(val) => (matricula = val.replace(/\D/g, ''))"
              :rules="[(val) => !!val || 'Obrigatório']"
              class="q-mb-sm"
            />
            <q-input
              filled
              v-model="cpf"
              label="CPF"
              mask="###.###.###-##"
              unmasked-value
              :rules="[(val) => (val && val.length === 11) || 'CPF inválido']"
              class="q-mb-sm"
            />
            <q-select
              filled
              v-model="unidades"
              :options="opcoesUnidades"
              label="Unidades"
              multiple
              emit-value
              map-options
              :rules="[(val) => (val && val.length > 0) || 'Obrigatório']"
              class="q-mb-sm"
            />
            <q-select
              filled
              v-model="sistemas"
              :options="opcoesSistemas"
              label="Sistemas"
              multiple
              emit-value
              map-options
              :rules="[(val) => (val && val.length > 0) || 'Obrigatório']"
              class="q-mb-md"
            />
            <q-btn label="CADASTRAR" type="submit" class="full-width bg-black text-white" />
          </q-form>
        </q-tab-panel>

        <!-- PAINEL DE LOGIN -->
        <q-tab-panel name="login" class="q-pa-none q-pt-md">
          <div class="text-subtitle1 text-weight-bold q-mb-md">Login do Cadastrador</div>
          <q-form @submit="loginCadastrador" greedy>
            <q-input
              filled
              v-model="loginCpf"
              label="CPF"
              mask="###.###.###-##"
              unmasked-value
              :rules="[(val) => (val && val.length === 11) || 'CPF inválido']"
              class="q-mb-sm"
            />
            <q-input
              filled
              v-model="loginMatricula"
              label="Matrícula"
              :rules="[(val) => !!val || 'Obrigatório']"
              class="q-mb-sm"
            />
            <q-input
              filled
              v-model="loginEmail"
              type="email"
              label="E-mail"
              :rules="[(val) => !!val || 'Obrigatório']"
              class="q-mb-sm"
            />
            <q-input
              filled
              v-model="loginSenha"
              type="password"
              label="Senha"
              :rules="[(val) => !!val || 'Obrigatório']"
              class="q-mb-md"
            />
            <q-btn label="ENTRAR" type="submit" class="full-width bg-black text-white" />
          </q-form>
        </q-tab-panel>
      </q-tab-panels>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const tab = ref('cadastro')
const router = useRouter()

// Estados Cadastro
const nome = ref('')
const matricula = ref('')
const cpf = ref('')
const sistemas = ref([])
const unidades = ref([])

// Estados Login
const loginCpf = ref('')
const loginMatricula = ref('')
const loginEmail = ref('')
const loginSenha = ref('')

// Preenchimento Automático do LocalStorage
onMounted(() => {
  const savedData = localStorage.getItem('dados_cadastrador')
  if (savedData) {
    const parsedData = JSON.parse(savedData)
    loginCpf.value = parsedData.cpf || ''
    loginMatricula.value = parsedData.matricula || ''
    loginEmail.value = parsedData.email || ''
    loginSenha.value = parsedData.senha || ''
  }
})

function voltarLogin() {
  router.push('/') // Ajuste a rota conforme seu arquivo de rotas
}

// Funções de Cadastro e Login mantidas...
const opcoesSistemas = [
  { label: 'Infopol', value: 'infopol' },
  { label: 'SGTI', value: 'sgti' },
  { label: 'SCPP', value: 'scpp' },
  { label: 'Legis', value: 'legis' },
]
const opcoesUnidades = [
  { label: 'DHPP', value: 'dhpp' },
  { label: 'Acadepol', value: 'acadepol' },
  { label: 'CPC', value: 'cpc' },
  { label: 'Core', value: 'core' },
  { label: 'Corregedoria SDS', value: 'corregedoria_sds' },
]

async function cadastrar() {
  try {
    const response = await fetch('http://localhost:3000/cadastro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome: nome.value,
        matricula: matricula.value,
        cpf: cpf.value,
        sistemas: sistemas.value,
        unidades: unidades.value,
      }),
    })
    if (response.ok) {
      alert('Cadastro realizado com sucesso')
      router.push('/')
    }
  } catch (err) {
    alert(`Erro: ${err.message}`)
  }
}

async function loginCadastrador() {
  console.log('Login:', { cpf: loginCpf.value, email: loginEmail.value })
}
</script>

<style scoped>
.bg-login {
  background-image: url('/icons/PCPEtransparente.png');
  background-size: cover;
  background-position: center;
  min-height: 100vh;
}
.login-card {
  background: rgba(255, 255, 255, 0.85) !important;
  border-radius: 12px;
  backdrop-filter: blur(10px);
}
:deep(.q-field__label),
:deep(.q-field__native) {
  color: black !important;
}
</style>
