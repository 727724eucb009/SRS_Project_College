import React from 'react'
import ReactDOM from 'react-dom'
import {BrowserRouter} from 'react-router-dom'
import App from './App'
import {OrderProvider} from './context/OrderContext'

ReactDOM.render(
  <OrderProvider>
    <BrowserRouter>
      <App/>
    </BrowserRouter>
  </OrderProvider>,
  document.getElementById('root')
)