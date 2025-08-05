'use client';

import { ApolloProvider } from '@apollo/client';
import client from '../../lib/apolloClient';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import Header from '../Components/Header.jsx';
import '../../lib/fontawesome'; // this must come before any icon usage
import 'animate.css';
import '../assets/css/bootstrap.min.css';
import '../assets/css/style.css';
import BootstrapJsLoader from '@/Components/BootstrapJsLoader';
import Footer from '@/Components/Footer';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import PropTypes from 'prop-types';

function MyApp({ Component, pageProps }) {  

  return (
    <ApolloProvider client={client}>
     <BootstrapJsLoader />
      <Header />
      <Component {...pageProps} />
      <Footer />
    </ApolloProvider>
  );
}
  
MyApp.propTypes = {
  Component: PropTypes.elementType.isRequired,
  pageProps: PropTypes.object
};

export default MyApp;
