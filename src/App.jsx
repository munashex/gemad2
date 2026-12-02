// import Home from './pages/Home'
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
// import Navbar from './components/Navbar'
// import Footer from './components/Footer'
// import ScrollToTop from './components/ScrollToTop'
// import Services from './pages/Services'
// import Contact from './pages/Contact'
// import About from './pages/About'
// import Commodities from './pages/commodities'
// import SocialResponsibility from './pages/SocialResponsibility'
// import OurTeam from './pages/OurTeam'
// import BusinessProfile from './pages/BusinessProfile'
// import NotFound from './pages/NotFound'

const DOMAIN = 'gemad.co.za' // <-- put your real domain here

const PrankError = () => {
  return (
    <div className="min-h-screen bg-black/90 flex items-center justify-center p-4 font-mono">
      <div className="w-full max-w-3xl bg-[#1a1a1a] border border-red-500/60 rounded-lg shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between bg-red-600/20 border-b border-red-500/60 px-5 py-3">
          <span className="text-red-400 font-semibold text-sm">
            Build Error
          </span>
          <span className="text-gray-400 text-xs">Next.js 14.2.3</span>
        </div>

        {/* Body */}
        <div className="p-5 text-sm text-gray-200 space-y-4">
          <p className="text-red-400 font-bold text-base">
            Error: Invalid host `{DOMAIN}` not configured in next.config.js
          </p>

          <p className="text-gray-300">
            Domain verification failed with GoDaddy. The A record for{' '}
            <span className="text-yellow-300">{DOMAIN}</span> does not match
            the expected value <span className="text-green-400">76.76.21.21</span>.
          </p>

          <pre className="bg-black/60 rounded p-4 text-xs text-gray-400 overflow-x-auto leading-relaxed">
{`  at verifyDomain (node_modules/next/dist/server/lib/router-utils/resolve-routes.js:214:19)
  at async DomainChecker.validate (vercel/domain-service/checker.js:88:11)
  at async Object.deploy (vercel/build/deploy.js:142:5)

  Deployment ID: dpl_7Hq2xKp9WmZ4rTbN3sLc
  Region:        cpt1
  Registrar:     GoDaddy (ns57.domaincontrol.com)
  Status:        ERROR_DOMAIN_VERIFICATION_FAILED`}
          </pre>

          <p className="text-gray-500 text-xs">
  Production deployment halted. Contact the support team and reference
  error code ERR_DOMAIN_4031 for assistance.
</p>
        </div>
      </div>
    </div>
  )
}

const App = () => {
  return <PrankError />

  // ORIGINAL APP (uncomment to restore, and remove the line above)
  // return (
  //   <div className="min-h-screen flex flex-col">
  //    <Router>
  //     <ScrollToTop />
  //     <Navbar/>
  //     <main className="grow">
  //       <Routes>
  //         <Route path="/" element={<Home/>}/>
  //         <Route path="/services" element={<Services/>}/>
  //         <Route path="/contact" element={<Contact/>}/>
  //         <Route path="/about" element={<About/>}/>
  //         <Route path="/commodities" element={<Commodities/>}/>
  //         <Route path="/social-responsibility" element={<SocialResponsibility/>}/>
  //         <Route path="/team" element={<OurTeam/>}/>
  //         <Route path="/bp" element={<BusinessProfile/>}/>
  //         <Route path="*" element={<NotFound/>}/>
  //       </Routes>
  //     </main>
  //     <Footer/>
  //    </Router>
  //   </div>
  // )
}

export default App