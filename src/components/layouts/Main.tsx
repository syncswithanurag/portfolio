import { ReactNode } from 'react'
import { Navbar } from './components/Navbar'
import { Box } from '@mui/material'
import { Footer } from './components/Footer';

export default function Main(props: {children : ReactNode}) {
  const {children} = props
  return (
    <Box>
      <Navbar />
      <Box mt={{ xs: 8, sm: 9 }}>{children}</Box>
      <Footer/>
    </Box>
  );
}
