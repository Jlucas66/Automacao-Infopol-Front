<template>
  <q-page class="bg-primary window-height window-width row justify-center items-center">
    <div class="column">
      <div class="row">
        <h5 class="text-h5 text-white q-my-md">Acesso ao Sistema</h5>
      </div>
      <div class="row">
        <q-card square bordered class="q-pa-lg shadow-24" style="width: 400px">
          <q-card-section>
            <q-form class="q-gutter-md">
              <q-input
                square
                filled
                v-model="cpf"
                label="CPF"
                mask="###.###.###-##"
                unmasked-value
                :rules="[(val) => !!val || 'CPF é obrigatório']"
              >
                <template v-slot:prepend>
                  <q-icon name="person" />
                </template>
              </q-input>

              <q-input
                square
                filled
                v-model="matricula"
                label="Matrícula"
                :rules="[(val) => !!val || 'Matrícula é obrigatória']"
              >
                <template v-slot:prepend>
                  <q-icon name="badge" />
                </template>
              </q-input>

              <q-input square filled v-model="email" type="email" label="E-mail">
                <template v-slot:prepend>
                  <q-icon name="email" />
                </template>
              </q-input>

              <q-input
                square
                filled
                v-model="password"
                :type="isPassword ? 'password' : 'text'"
                label="Senha"
              >
                <template v-slot:prepend>
                  <q-icon name="lock" />
                </template>
                <template v-slot:append>
                  <q-icon
                    :name="isPassword ? 'visibility_off' : 'visibility'"
                    class="cursor-pointer"
                    @click="isPassword = !isPassword"
                  />
                </template>
              </q-input>
            </q-form>
          </q-card-section>

          <q-card-actions class="q-px-md">
            <q-btn
              unelevated
              color="primary"
              size="lg"
              class="full-width"
              label="Entrar"
              @click="handleLogin"
            />
          </q-card-actions>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const cpf = ref('')
const matricula = ref('')
const email = ref('')
const password = ref('')
const isPassword = ref(true)

const handleLogin = () => {
  // Objeto com os dados do cadastrador
  const dadosCadastrador = {
    cpf: cpf.value,
    matricula: matricula.value,
    email: email.value,
    senha: password.value,
  }

  // Persistência no LocalStorage (Chave deve ser idêntica à usada na outra página)
  localStorage.setItem('dados_cadastrador', JSON.stringify(dadosCadastrador))

  console.log('Dados salvos no LocalStorage:', dadosCadastrador)

  // Redirecionamento para a página de automação/cadastro
  router.push('/cadastro')
}
</script>
