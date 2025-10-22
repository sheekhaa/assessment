import './App.css'
import './index.css'
import Dashboard from './lib/complex-components/dashboard'
import { Provider } from 'react-redux';
import store from './lib/redux/store';
import CommonToast from './lib/shared-components/toasts/commonToast';

function App() {
  return (
    <>
      <Provider store={store}>
        <Dashboard/>
        {/* if i want to show toast system available messages globally once */}
        <CommonToast/>
      </Provider>
    </>
  )
}
export default App;
