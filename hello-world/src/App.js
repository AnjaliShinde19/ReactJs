import logo from './logo.svg';
import './App.css';
// import GreetFunctCompo from './Components/Greet_FunctCompo';
// import WelcomeClsCompo from './Components/Welcome_ClsCompo';
import PropsFuncCompo from './Components/PropsExample/PropsFuncCompo';
import PropsClassCompo from './Components/PropsExample/PropsClassCompo';
import StateClassCompo from './Components/StateExample/StateClassCompo';
import CounterCompo from './Components/StateExample/CounterCompo';
import Destruct_FunctCompo from './Components/Destructring/Destruct_FunctCompo';
import Destruct_ClassCompo from './Components/Destructring/Destruct_ClassCompo';
import StateFuncCompo from './Components/StateExample/StateFuncCompo';
import ClickEvent from './Components/BindingEventHandler/ClickEvent';
import ParentComponent from './Components/ChildToParentCommunication/ParentComponent';
import UserGreeting from './Components/ConditionalRendering/UserGreeting';
import NameList from './Components/ListRendering/NameList';
import Stylesheet from './Components/StyleSheet/StyleSheet';
import InlineStyle from './Components/StyleSheet/InlineStyle';
import LifeCycleA from './Components/LifeCycleMethod/LifeCycleA';
import { FunctNamedExport } from './Components/NamedExport/FunctNamedExport';
import { ClassNamedExport, MockNamedExport } from './Components/NamedExport/ClassNamedExport';
import UserData from './Components/UserData/UserData';
import FormDataHandle from './Components/HTMLFormHandling/FormDataHandle';
import Fragments from './Components/Fragments/Fragments';
import Table from './Components/Fragments/Table';
import ParentCompo from './Components/PureComponent/ParentCompo';
import RefsExample from './Components/Refs/RefsExample';
import FocusInput from './Components/Refs/FocusInput';
import ForwardRef_InputParent from './Components/Refs/ForwardRef_InputParent';
import PortalExample from './Components/Portal/PortalExample';
import HeroName from './Components/ErrorBoundary/HeroName';
import ErrorBoundary from './Components/ErrorBoundary/ErrorBoundary';
import ClickCounter from './Components/HigherOrderComponent/ClickCounter';
import HoverCounter from './Components/HigherOrderComponent/HoverCounter';
import RenderPropsClickCounter from './Components/RenderProps/ClickCounter';
import RenderPropsHoverCounter from './Components/RenderProps/HoverCounter';
import User from './Components/RenderProps/User';
import Counter from './Components/RenderProps/Counter';
import ComponentC from './Components/ContextAPI/ComponentC';
import { UserProvider } from './Components/ContextAPI/userContext';
import GetPostList from './Components/HTTP_Axios/GetPostList';
import PostForm from './Components/HTTP_Axios/PostForm';

function App() {

  const sendDataHandler = (childData) => {
    alert(`This data received from child - ${childData}`)
  }

  const name = "React"
  const age = 32

  return (
    <div className="App">
      <h1>This is my first REACT program.</h1> <hr />

      {/* --------------------------- PropType (classWork) ----------------------------------
      <UserData name={name} age={age} ></UserData>

      {/* --------------------------- Named component export (classWork) ----------------------------------*/}
      {/* <FunctNamedExport greeting="Hello React" sendDataHandler={sendDataHandler} />
      <ClassNamedExport message="Welcome React" sendDataHandler={sendDataHandler} /> */}
      {/* <MockNamedExport />  */}

      {/* <GreetFunctCompo /> function Component */}
      {/*<WelcomeClsCompo></WelcomeClsCompo> Class Component */}

      {/* -------------------------------------------------Props------------------------------------------------------- */}
      {/* function compo example */}
      <PropsFuncCompo name="Bruce">
        <h2>This is children Props</h2>
      </PropsFuncCompo>

      <PropsFuncCompo name="Clark">
        <button>Click me</button>
      </PropsFuncCompo>

      <PropsFuncCompo name="Diana" />

      {/* Class compo example */}
      <PropsClassCompo name="Bruce">
        <h2>This is class children Props</h2>
      </PropsClassCompo>
      <PropsClassCompo name="Clark">
        <button>class button</button>
      </PropsClassCompo>
      <PropsClassCompo name="Diana" />

      {/* ----------------------------------------------------State---------------------------------------------------- */}
      {/* function compo example */}
      <StateClassCompo></StateClassCompo>
      <hr />
      <StateFuncCompo></StateFuncCompo>
      <CounterCompo />

      {/* ----------------------------------------------------Destructuring props---------------------------------------- */}
      <Destruct_FunctCompo name="Bruce" heroname="SuperMan" />
      <Destruct_ClassCompo name="Diana" heroname="Wonder Woman" />

      {/* ----------------------------------------------------Event Handler---------------------------------------- */}
      <ClickEvent />

      {/* ---------------------------Method as props (child to parent communication)---------------------------------- */}
      <ParentComponent></ParentComponent>

      {/* ---------------------------Conditional rendering---------------------------------- */}
      <UserGreeting/>

      {/* ---------------------------List rendering---------------------------------- */}
      <NameList></NameList> 

      {/* ---------------------------StyleSheet---------------------------------- */}
      <Stylesheet primary={true} /> 
      <InlineStyle />

      {/* --------------------------- HTML Form ---------------------------------- */}
      <FormDataHandle></FormDataHandle>

      {/* -----LifeCycle methods in Class Component ---------------------------------- */}
      {/* 1. Mounting 2. Updating 3. Unmounting 4. Error handling */}
      {/*1. Mounting lifecycle methods:-
          a. constructor(props)
          b. getDerivedStateFromProps(props, state)
          c. render()/
          d. componentDidMount()

      2. Updating lifecycle methods:-
          a. getDerivedStateFromProps(props, state)
          b. shouldComponentUpdate()
          c. render()
          d. GetSnapshotBeforeUpdate(prevProp,prevState)
          e. componentDidUpdate(prevProp,prevState,snapshot) 
          
      3. Unmounting method
          a. componentWillUnmount() */}
      <LifeCycleA /> 

      {/* --------------------------- Fragments ---------------------------------- */}
      {/* <Fragments />
      <Table/> */}

      {/* --------------------Pure Component (This works only for class based components)--------------------------- */}
      {/* ------------------ Memo (Pure Component like feature for Function component)---------------------------------- */}
      {/* <ParentCompo /> */}

      {/* --------------------------- Refs ---------------------------------- */}
      {/* Refs to Input element */}
      {/* <RefsExample />  */}

      {/* Refs to Class Component */}
      {/* <FocusInput /> */}

      {/* Forwarding Refs */}
      {/* <ForwardRef_InputParent /> */}

      {/* ----------------------Portal (break the react DOM structure) ---------------------------------- */}
      {/* <PortalExample /> */}

      {/* ---------------------- Error Boundary ---------------------------------- */}
      {/* <ErrorBoundary><HeroName heroName="SpiderMan" /></ErrorBoundary>
      <ErrorBoundary><HeroName heroName="BatMan" /></ErrorBoundary>
      <ErrorBoundary><HeroName heroName="Joker" /></ErrorBoundary> */}

      {/* ---------------------- Higher Order Component (HOC)---Sharing code------------------------------- */}
      {/* counter code duplication in below 2 components. solution is HOC */}
      {/* <ClickCounter name="Anjali" />
      <HoverCounter name="Dudu" /> */}

      {/* ---------------------- Render Props ----Sharing code ---------------------------------- */}
      {/* <RenderPropsClickCounter />
      <RenderPropsHoverCounter />
      <User render={(isLoggedIn) => isLoggedIn ? "Anjali" : "Guest"} /> */}

      {/* <Counter render={(count, IncrementCount) => <RenderPropsClickCounter count={count} IncrementCount={IncrementCount} />} ></Counter>
      <Counter render={(count, IncrementCount) => <RenderPropsHoverCounter count={count} IncrementCount={IncrementCount} />} ></Counter> */}

      {/* -------------------- Context (Pass data from App Component to child components) ---------------------------- */}
      {/* <UserProvider value="Anjali">
        <ComponentC />
      </UserProvider> */}

      {/* -------------------------------------- HTTP (Axios) -------------------------------- */}
      {/* <GetPostList /> */}
      {/* <PostForm /> */}
    </div>
  );
}

export default App;
