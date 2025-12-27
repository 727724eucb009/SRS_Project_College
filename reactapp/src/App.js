import React from 'react';
import { Switch, Route } from 'react-router-dom';
import OrderList from './pages/OrderList';
import AddOrder from './pages/AddOrder';
import OrderDetails from './pages/OrderDetails';
import OrderStatus from './pages/OrderStatus';

const App = () => {
  return (
    <Switch>
      <Route path="/add" component={AddOrder} />
      <Route path="/order/:id" component={OrderDetails} />
      <Route path="/status/:id" component={OrderStatus} />
      <Route exact path="/" component={OrderList} />
    </Switch>
  );
};

export default App;