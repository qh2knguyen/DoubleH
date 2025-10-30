import {BrowserRouter as Router, Route, Routes} from 'react-router';
import { Toaster } from 'sonner';

import { AudioPlayer } from './components/AudioPlayer';

import HomePage from './pages/HomePage';
import Moments from './pages/Moments';
import Password from './pages/Password';
import Selecter from './pages/Selecter';
import Puzzle from './pages/Puzzle';
import Message from './pages/Message';
import Jigsaw from './pages/Jigsaw';

function App() {
  return (
    <>
      <Toaster position="bottom-right" richColors />

      <Router>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/password' element={<Password />} />
          <Route path='/selecter' element={<Selecter />} />
          <Route path='/moments' element={<Moments />} />
          <Route path='/puzzle' element={<Puzzle />} />
          <Route path='/message' element={<Message />} />
          <Route path='/jigsaw' element={<Jigsaw />} />
        </Routes>
      </Router>
      
      <AudioPlayer />
    </>
  )
}

export default App
