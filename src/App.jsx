import { Suspense } from 'react';
import './App.css';
import Countries from './component/countries/Countries';

const countriesPromise = fetch('https://openapi.programming-hero.com/api/all',
).then(res => res.json());

function App() {
  return (
    <>
      <Suspense fallback='Loading Countries'>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  );
}

export default App;
