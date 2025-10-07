import { ButtonComponent } from "../../components/button"
import { InputComponent } from "../../components/Input"

export const Cadastro = () => {
  return (
    <>
    <h2>Cadastro de Muso</h2>
    <form>
      <InputComponent id="nome" type="text" placeholder="Digite o nome do gostoso"/>
      <InputComponent id="email" type="email" placeholder="name25cm+@email.com"/>
      <InputComponent id="tel" type="tel" placeholder="(xx) xxxxx-xxxx"/>
      <ButtonComponent>Cafetinar</ButtonComponent>
      <ButtonComponent model="secondary">Voltar</ButtonComponent>
    </form>
    </>
  )
}
