import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet, Text, View, TextInput, TouchableOpacity, Image } from 'react-native';
import { ScrollView } from 'react-native';

export default function App() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [resultado, setResultado] = useState('');
  const [classificacao, setClassificacao] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [corResultado, setCorResultado] = useState("#000");

  function calcularIMC() {
    setResultado("");

    if (!peso || !altura) {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
      return;
    }

    const pesoNum = parseFloat(peso);
    let alturaNum = parseFloat(altura);

    if (alturaNum > 3) {
      alturaNum = alturaNum / 100;
    }

    if (isNaN(pesoNum) || isNaN(alturaNum)) {
      Alert.alert("Erro", "Por favor, insira números válidos.");
      return;
    }

    if (pesoNum <= 0 || alturaNum <= 0) {
      Alert.alert("Erro", "Os valores devem ser maiores que zero.");
      return;
    }

    const imc = pesoNum / (alturaNum * alturaNum);
    const imcFormatado = imc.toFixed(2);
    setResultado(imcFormatado);

    if (imc < 18.5) {
      setClassificacao("Abaixo do peso");
      setMensagem("Atenção: procure orientação nutricional.");
      setCorResultado("#3498db");
    }
    else if (imc < 25) {
      setClassificacao("Peso normal");
      setMensagem("Parabéns! Continue mantendo hábitos saudáveis.");
      setCorResultado("#2ecc71");
    }
    else if (imc < 30) {
      setClassificacao("Sobrepeso");
      setMensagem("Atenção: reveja alimentação e prática de exercícios.");
      setCorResultado("#f1c40f");
    }
    else if (imc < 35) {
      setClassificacao("Obesidade Grau I");
      setMensagem("Procure orientação profissional.");
      setCorResultado("#e67e22");
    }
    else if (imc < 40) {
      setClassificacao("Obesidade Grau II");
      setMensagem("É importante buscar acompanhamento médico.");
      setCorResultado("#e74c3c");
    }
    else {
      setClassificacao("Obesidade Grau III (Mórbida)");
      setMensagem("Procure ajuda médica com urgência.");
      setCorResultado("#c0392b");
    }
  }

  function limparCampos() {
    setPeso("");
    setAltura("");
    setResultado("");
    setClassificacao("");
    setMensagem("");
    setCorResultado("#000");
  }

  return (

    <ScrollView contentContainerStyle={styles.container}>

      <Image style={styles.Image} source={require("./assets/barbie-logo-png.png")} />

      <Text style={styles.titulo}>
        Calcule o seu IMC
      </Text>

      <View style={styles.inputContainer}>

        <TextInput
          style={styles.input}
          placeholder="Digite seu peso (kg)"
          value={peso}
          onChangeText={setPeso}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Digite sua altura (m)"
          value={altura}
          onChangeText={setAltura}
          keyboardType="numeric"
        />


        <TouchableOpacity onPress={calcularIMC} style={styles.button}>
          <Text style={styles.buttonText}>Calcular IMC</Text>
        </TouchableOpacity>

       
      </View>


      {resultado ? (
        <View style={styles.resultContainer}>
          <Text style={[styles.resultText, { color: corResultado }]}>
            Seu IMC: {resultado}
          </Text>
          <Text style={styles.classificacaoText}>{classificacao}</Text>
          <Text style={styles.mensagemText}>{mensagem}</Text>

          <TouchableOpacity onPress={limparCampos} style={styles.clearButton}>
            <Text style={styles.clearButtonText}>Limpar</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      <StatusBar style="auto" />
    </ScrollView>


  );
}

  const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: 'pink',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  Image: {
    width: 200,
    height: 200,
    marginBottom: 15,
    resizeMode: 'contain',
  },

  titulo: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 20,
  },

  inputContainer: {
    width: '100%',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
    gap: 12,
  },

  input: {
    height: 50,
    borderColor: '#dcdde1',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },

  button: {
    backgroundColor: '#007bff',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  aviso: {
    fontSize: 13,
    color: '#7f8c8d',
    textAlign: 'center',
    marginTop: 5,
  },

  resultContainer: {
    marginTop: 25,
    width: '100%',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },

  resultText: {
    fontSize: 26,
    fontWeight: 'bold',
  },

  classificacaoText: {
    fontSize: 18,
    marginTop: 10,
    fontWeight: '600',
    color: '#34495e',
  },

  mensagemText: {
    fontSize: 15,
    marginTop: 8,
    textAlign: 'center',
    color: '#555',
  },

  clearButton: {
    marginTop: 15,
    backgroundColor: '#e74c3c',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 8,
  },

  clearButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});