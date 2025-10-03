import { BrowserRouter } from 'react-router-dom';
import Routers from './routes';
import { baseNamePath } from './utils/constant';

function App() {
  return (
    <BrowserRouter basename={baseNamePath}>
      <Routers />
    </BrowserRouter>
  );
}

export default App;
