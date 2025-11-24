import './App.css';
import { AutocompleteInput } from './components/AutocompleteInput';
import { CategoryFilter } from './components/Categories';
import { ProductList } from './components/ProductList';
import { ProductsProvider } from './context/ProductsContext';
import { SearchProvider } from './context/SearchContext';

function App() {

  return (
    <div className="App">
      <h1 style={{textAlign: "center"}}>Easy Buy</h1>
      <ProductsProvider>
        <SearchProvider>
          <AutocompleteInput />
          <CategoryFilter />
          <div className='plp'>
            <ProductList />
          </div>
        </SearchProvider>
      </ProductsProvider>
    </div>
  );
}

export default App;
