import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { PrimeReactProvider } from 'primereact/api';
import 'primereact/resources/themes/lara-light-pink/theme.css'
import {Provider} from 'react-redux'
import {store} from './Store/store'
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(


  <React.StrictMode>
      <PrimeReactProvider >
        <Provider store={store}>
    <App />
        </Provider>
       </PrimeReactProvider>
  </React.StrictMode>

);


