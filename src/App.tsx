import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./routes/ProtectedRoute";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Home from "./pages";
import ItemList from "./pages/items/List";
import ItemDetail from "./pages/items/Detail";
import RentalForm from "./pages/rentals/Form";
import RentalList from "./pages/rentals/List";
import RentalDetail from "./pages/rentals/Detail";
import Payment from "./pages/payments/Payment";
import Profile from "./pages/user/Profile";
import GuestRoute from "./routes/GuestOnlyRoute";
import PublicLayout from "./layouts/PublicLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Guest Only Routes */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route element={<PublicLayout />}>
          {/* Public (tanpa login, bebas akses) */}
          <Route path="/" element={<Home />} />
          <Route path="/items" element={<ItemList />} />
          <Route path="/items/:id" element={<ItemDetail />} />

          {/* Protected (butuh login) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/rentals" element={<RentalList />} />
            <Route path="/rentals/new" element={<RentalForm />} />
            <Route path="/rentals/:id" element={<RentalDetail />} />
            <Route path="/payments/:rentalId" element={<Payment />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App