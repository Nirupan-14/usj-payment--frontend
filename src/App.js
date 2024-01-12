import './App.css';
import { logo, uoj } from './Assets/index';
import FormCard from './Components/FormCard/FormCard';
import ProgressBar from './Components/ProgressBar/ProgressBar';
import { useProgressContext } from './ContextProvider/ProgressContext';

function App() {
  //const {progress, setProgress} = useProgressContext();

  return (
    <div className='App bg-[#E1E6FA] h-full '>
      <div className='mx-auto flex justify-center p-5 shadow-lg bg-[#5a78f0] '>
        <img
          className=' w-[500px] shadow p-2 px-20  rounded-lg bg-white '
          src={logo}
          alt='logo'
        />
      </div>
      <div className='  justify-center m-2 p-2 rounded-lg bg-white '>
        <ProgressBar />
      </div>
      <div
        className='m-2 rounded-lg shadow-lg '
        style={{ backgroundImage: `url(${uoj})`, backgroundSize: 'cover' }}
      >
        <div className='p-5 '>
          <FormCard />
        </div>
      </div>
      <div className='bg-white p-5 font-Agbalumo'>
        <h1>
          Copyright © 2023 - UOJ Payment | Speed IT Net - All Rights Reserved
        </h1>
      </div>
    </div>
  );
}

export default App;
