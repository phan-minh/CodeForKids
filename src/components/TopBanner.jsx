import { Box, Typography, Link } from '@mui/material'

export default function TopBanner() {
  return (
    <Box
      sx={{
        bgcolor: '#e3f2fd',
        py: 1,
        px: 2,
        textAlign: 'center',
      }}
    >
      <Typography variant="body2" sx={{ color: 'grey.800' }}>
        <Box component="span" sx={{ fontWeight: 600, color: 'primary.main' }}>Dạy bằng tiếng Anh</Box>
        {' • '}
        <Box component="span" sx={{ fontWeight: 600, color: 'primary.main' }}>Rèn luyện kỹ năng mềm</Box>
        {' — Các khóa học đáp ứng đa dạng trình độ và nhu cầu. '}
        <Link
          href="#"
          sx={{
            color: 'primary.main',
            fontWeight: 600,
            textDecoration: 'none',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          Thực hiện kiểm tra đánh giá trình độ
        </Link>
      </Typography>
    </Box>
  )
}
