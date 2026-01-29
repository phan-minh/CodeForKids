import { Component } from 'react'
import { Box, Typography, Button } from '@mui/material'

export default class ErrorBoundary extends Component {
  state = { hasError: false, error: null }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            p: 3,
            bgcolor: '#fff3e0',
          }}
        >
          <Typography variant="h5" color="error" gutterBottom>
            Có lỗi xảy ra
          </Typography>
          <Typography component="pre" sx={{ color: 'grey.800', fontSize: 12, mb: 2, overflow: 'auto', maxWidth: '100%' }}>
            {this.state.error?.toString?.()}
          </Typography>
          <Button variant="contained" onClick={() => this.setState({ hasError: false, error: null })}>
            Thử lại
          </Button>
        </Box>
      )
    }
    return this.props.children
  }
}
