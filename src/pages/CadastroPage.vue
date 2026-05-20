<template>
  <q-page class="q-pa-md">

    <div class="text-h5 q-mb-lg">
      Automação INFOPOL
    </div>

    <!-- CPF -->

    <q-input
      v-model="cpf"
      label="CPF do usuário"
      filled
    />

    <q-btn
      label="Buscar"
      color="primary"
      class="q-mt-md"
      @click="buscar"
    />

    <!-- DADOS -->

    <q-card
      v-if="usuario"
      class="q-mt-lg"
    >

      <q-card-section>

        <div class="text-h6">
          {{ usuario.nome }}
        </div>

        <div>
          CPF: {{ usuario.cpf }}
        </div>

      </q-card-section>

    </q-card>

    <!-- UNIDADES -->

    <q-select
      class="q-mt-lg"
      filled
      v-model="unidadeSelecionada"
      :options="unidades"
      option-label="nome"
      option-value="id"
      label="Selecione a unidade"
    />

    <!-- EXECUTAR -->

    <q-btn
      label="Executar Automação"
      color="positive"
      class="q-mt-lg"
      :loading="loading"
      @click="executar"
    />

  </q-page>
</template>

<script setup>

import { ref, onMounted } from "vue";

import { Notify } from "quasar";

import {
  buscarUsuario
} from "../services/usuarios.service";

import {
  listarUnidades
} from "../services/unidades.service";

import {
  executarAutomacao
} from "../services/automacao.service";

const cpf = ref("");

const usuario = ref(null);

const unidades = ref([]);

const unidadeSelecionada = ref(null);

const loading = ref(false);

async function carregarUnidades() {

  const response = await listarUnidades();

  unidades.value = response.dados.map(
    (u) => ({
      id: u[0],
      nome: u[1]
    })
  );

}

async function buscar() {

  const response = await buscarUsuario(
    cpf.value
  );

  if (response.erro) {

    Notify.create({
      type: "negative",
      message: response.erro
    });

    return;
  }

  usuario.value = {

    nome: response.dados[1],

    cpf: response.dados[2]

  };

}

async function executar() {

  if (!usuario.value) {

    Notify.create({
      type: "negative",
      message: "Busque um usuário"
    });

    return;
  }

  if (!unidadeSelecionada.value) {

    Notify.create({
      type: "negative",
      message: "Selecione uma unidade"
    });

    return;
  }

  loading.value = true;

  try {

    const response = await executarAutomacao(

      usuario.value.cpf,

      unidadeSelecionada.value.id

    );

    if (response.sucesso) {

      Notify.create({
        type: "positive",
        message: "Automação iniciada!"
      });

    } else {

      Notify.create({
        type: "negative",
        message: "Erro na automação"
      });

    }

  } catch {

    Notify.create({
      type: "negative",
      message: "Erro ao conectar API"
    });

  } finally {

    loading.value = false;

  }

}

onMounted(() => {

  carregarUnidades();

});

</script>