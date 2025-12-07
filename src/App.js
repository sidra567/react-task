import logo from './logo.svg';
import './App.css';
import Welcomereact from './component/Welcomereact';
import Header from './component/Header';
import Footer from './component/Footer';
import Greeting from './component/Greeting';
import Counter from './component/Counter';
import Toggle from './component/Toggle';
import LiveInput from './component/LiveInput';
import FruitList from './component/FruitList';
import AddItemList from './component/AddItemList';
import LoginForm from './component/LoginForm';

function App() {
    return (
    <>
  <Header />
 <Welcomereact />
 <Footer />
  <Greeting name="Sidra" />
  <Counter />
  <Toggle />
  <LiveInput />
  <FruitList />
  <AddItemList />
  <LoginForm />

    </>
  )
   
}

export default App;
