import { Suspense } from 'react';
import { useRoutes } from 'react-router-dom';

// import MainRoutes from './main-routes';
import PublicRoutes from './public-routes';
import { Loader } from '@/components/uis/loader';

const Routers = () => {
  return (
    <Suspense fallback={<Loader />}>
      {/* {useRoutes([MainRoutes, PublicRoutes])} */}
      {useRoutes([PublicRoutes])}
    </Suspense>
  );
};

export default Routers;
