import './App.css'

import BotaoVerde from './components/BotaoVerde'
import CabecalhoLoja from './components/CabecalhoLoja'
import BotaoUniversal from './components/BotaoUniversal'
import CrachaVisitante from './components/CrachaVisitante'
import AvisoSistema from './components/AvisoSistema'
import ContadorLikes from './components/ContadorLikes'
import Disjuntor from './components/Disjuntor'
import CampoDigitacao from './components/CampoDigitacao'
import AcessoBancario from './components/AcessoBancario'
import SenhaSecreta from './components/SenhaSecreta'

function App() {
  return (
    <>
      <CabecalhoLoja />

      <BotaoVerde />

      <BotaoUniversal textoBotao="Fazer Login" />
      <BotaoUniversal textoBotao="Cadastrar" />
      <BotaoUniversal textoBotao="Recuperar Senha" />

      <CrachaVisitante nome="João Stopiglia" acesso="Visitante" />

      <AvisoSistema mensagem="Servidor offline!" corAlerta="red" />
      <AvisoSistema mensagem="Tudo certo!" corAlerta="green" />

      <ContadorLikes />

      <Disjuntor />

      <CampoDigitacao />

      <AcessoBancario />

      <SenhaSecreta />
    </>
  )
}

export default App