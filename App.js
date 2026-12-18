import { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { initDatabase } from './src/database/db';
import { getProducts } from './src/database/productQueries';
import { formatRupiah } from './src/utils/format';

export default function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    (async () => {
      await initDatabase();
      setProducts(await getProducts());
    })();
  }, []);

  return (
    <ScrollView contentContainerStyle={{ padding: 24, paddingTop: 60 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 12 }}>
        Tes Database ({products.length} produk)
      </Text>
      {products.map((p) => (
        <View key={p.id} style={{ marginBottom: 10 }}>
          <Text>
            {p.name} ({p.category_name}) {p.is_active ? '' : '[nonaktif]'}
          </Text>
          <Text>{p.description} - {formatRupiah(p.price)}</Text>
        </View>
      ))}
    </ScrollView>
  );
}