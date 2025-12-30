import {Route, Routes} from 'react-router-dom'
import Home from "./Blogs/Home"
import Cat from './Blogs/Cat'
import Dog from "./Blogs/Dog"
import Lion from "./Blogs/Lion"
import API from "./API"

function Section()
{
    return(
        <section>
            <Routes>
                <Route path='/' element={<Home title={'Home page'}/>} />
                <Route path='/dog' element={<Dog title={'Dog'}/>} />
                <Route path='/cat' element={<Cat title={'Cat'}/>} />
                <Route path='/lion' element={<Lion title={'Lion'}/>} />
                <Route path='/api' element={<API/>} />
            </Routes>
        </section>
    )
}

export default Section