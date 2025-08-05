import { ApolloClient, InMemoryCache } from '@apollo/client';

const client = new ApolloClient({
  uri: 'https://dev-raphaels.pantheonsite.io/graphql',
  cache: new InMemoryCache()
});

export default client;


// here we start getting the data from the graphql api

// export const GET_HOME_PAGE = gql`
//   query GetHomePage {
//      page(id: "home", idType: URI, asPreview: false) {
//     id
//     title
//     getHomePage {
//       bannerTitle    
//       bannersubTitle      
//       bannerLogoImg {
//         node {
//           mediaType
//           sourceUrl
//         }
//     }
//       bannerBgImage {
//         node {
//           mediaType
//           sourceUrl
//         } 
//     }
// }
//   }
// `;



