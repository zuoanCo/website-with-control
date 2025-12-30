import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { useRoutes } from 'react-router-dom';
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

export function render(url) {
  return ReactDOMServer.renderToString(
    <React.StrictMode>
      <Provider store={store}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </Provider>
    </React.StrictMode>
  );
}
