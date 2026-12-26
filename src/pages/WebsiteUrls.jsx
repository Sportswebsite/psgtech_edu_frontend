import UrlDirectory from "../components/UrlDirectory";
import { weburls } from "../data/Weburls";
 import Header from "../components/Header.jsx";

function WebsiteUrls() {

    return (
      <>
          <Header />
          <UrlDirectory items={weburls} />
      </>

    );
}

export default WebsiteUrls;