import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
// import Jsx from './First/jsx';
// import Greeting from './First/Greeting';
// import Classco from './Classco';
// import List from './First/List';
// import Condition from './First/Condition';
// import Hooks from './First/Hooks';
// import SetTime from './First/SetTime';
// import ClassComponent from './First/ClassComponent';
// import Controlled from './First/Controlled';
// import UnControlled from './First/UnControlled';
// import Form from './First/Form';
// import Register from './First/Register';
// import LoginForm from './First/LoginForm';
// import Timer from './First/Timer';
// import Voice from './First/Voice';
// import LifeCycle from './First/LifeCycle';
// import LifeCycComponent from './First/LifeCycComponent';
// import Taggle from './First/Taggle';
// import Display from './Context/Display';
// import Provider from './Context/Provider';
// import RegisterNew from './Context/RegisterNew';
// import LoginPage from './Context/LoginPage';
// import NewForm from './Context/NewForm';
// import App1 from './Context/App1';
// import Home from './Context/Home';
// import Reducer from './Application/Reducer';
// import API from './Application/API';
import Props from './Test/Props';
import Timer from './First/Timer';
import Timer1 from './Test/Timer1';
import API from './Application/API';
import UI from './Redux/UI';
import Main from './Redux/Main';
import Environment from './Environment/Environment';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    <Main/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
