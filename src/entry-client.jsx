import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, useRoutes } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { routes } from './router/routes';
import './index.css';
import './styles/design-system.css';
import '@douyinfe/semi-ui/dist/css/semi.css';
import './i18n';

const App = () => {
  const element = useRoutes(routes);
  return element;
};

ReactDOM.hydrateRoot(document.getElementById('root'),
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
