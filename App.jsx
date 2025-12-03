import { useState,useEffect,useRef,useReducer } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'





const initialState = { 

 data: [], 

 isLoading: false, 

 isError: false, 

 searchTerm: 'react', 

}; 

 

function storiesReducer(state, action) { 

 switch (action.type) { 

   case 'FETCH_INIT': 

     return { ...state, isLoading: true, isError: false }; 

   case 'FETCH_SUCCESS': 

     return { ...state, isLoading: false, data: action.payload }; 

   case 'FETCH_FAILURE': 

     return { ...state, isLoading: false, isError: true }; 

   case 'REMOVE_ITEM': 

     return { ...state, data: state.data.filter(item => item.objectID !== action.payload) }; 

   case 'SET_SEARCH_TERM': 

     return { ...state, searchTerm: action.payload }; 

   default: 

     throw new Error(); 

 } 

} 

 

function App() { 

 const inputRef = useRef(); 

 const [state, dispatch] = useReducer(storiesReducer, initialState); 

  useEffect(() => {
    const fetchStories = async () => {
      dispatch({ type: 'FETCH_INIT' });
      try {
        const response = await fetch(
          `https://hn.algolia.com/api/v1/search?query=${state.searchTerm}`
        );
        const result = await response.json();
        dispatch({ type: 'FETCH_SUCCESS', payload: result.hits });
      } catch {
        dispatch({ type: 'FETCH_FAILURE' });
      }
    };
 fetchStories();
  }, [state.searchTerm]);


 return ( 

   <div> 

     <h1>My Articles</h1> 

     { <form
        onSubmit={(e) => {
          e.preventDefault();
          dispatch({ type: 'SET_SEARCH_TERM', payload: inputRef.current.value });
        }}
      >
        <input
          type="text"
          ref={inputRef}
          defaultValue={state.searchTerm}
          style={{ marginRight: '8px' }}
        />
        <button
        type="submit"
          onClick={() => inputRef.current.focus()} 
        >
          Search
        </button>
      </form>} 

   </div> 

 ); 

} 

 

export default App;