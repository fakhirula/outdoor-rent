import { useState } from "react";
import { Catalog } from "../components/Catalog";
import { BookingPanel, PaymentPanel } from "../components/BookingPanel";
import type { Item, Rental } from '../api';
import { useAuth } from '../hooks/useAuth';

export default function Home() {
  const { client } = useAuth();
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [createdRental, setCreatedRental] = useState<Rental | null>(null);

  return (
    <>
      <Catalog client={client} onSelect={item => { setSelectedItem(item); setCreatedRental(null); }} />
      <BookingPanel item={selectedItem} client={client} onCreated={r => setCreatedRental(r)} />
      <PaymentPanel rental={createdRental} client={client} />
    </>
  );
}
