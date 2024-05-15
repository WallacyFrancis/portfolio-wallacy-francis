import dynamic from "next/dynamic"
import Home from "@/components/Home"

const Page = () => {

  return <Home />

}

export default dynamic(() => Promise.resolve(Page), {ssr: false })