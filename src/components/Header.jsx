import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AppBar, Toolbar, Typography, Button, Box, Menu, MenuItem, Chip } from '@mui/material'
import CodeIcon from '@mui/icons-material/Code'
import StarIcon from '@mui/icons-material/Star'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

const courseMenuItems = [
  { label: 'Tất cả khóa học', to: '/cac-khoa-hoc' },
  { label: 'Lập trình vỡ lòng', to: '/cac-khoa-hoc?loai=vo-long' },
  { label: 'Code cho trẻ cấp 1', to: '/cac-khoa-hoc?loai=cap-1' },
  { label: 'Code cho trẻ cấp 2', to: '/cac-khoa-hoc?loai=cap-2' },
  { label: 'Lập trình nâng cao', to: '/cac-khoa-hoc?loai=nang-cao' },
  { label: 'Luyện thi & dự án', to: '/cac-khoa-hoc?loai=du-an' },
  { label: 'Học theo chủ đề', to: '/cac-khoa-hoc?loai=chu-de', new: true },
]

export default function Header() {
  const location = useLocation()
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)
  const isHome = location.pathname === '/'
  const isCourses = location.pathname === '/cac-khoa-hoc'
  const isAbout = location.pathname === '/ve-codekids'
  const isContact = location.pathname === '/lien-he'

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)

  const NavLink = ({ to, children, active }) => (
    <Typography
      component={Link}
      to={to}
      variant="body1"
      sx={{
        color: active ? 'primary.main' : 'grey.700',
        textDecoration: active ? 'underline' : 'none',
        fontWeight: active ? 600 : 400,
        '&:hover': { color: 'primary.main' },
      }}
    >
      {children}
    </Typography>
  )

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'white',
        color: 'grey.800',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <CodeIcon sx={{ color: 'primary.main', fontSize: 32 }} />
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              color: 'grey.900',
              fontWeight: 700,
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            CodeKids
            <StarIcon sx={{ color: 'primary.main', fontSize: 18, ml: 0.25 }} />
          </Typography>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3 }}>
          <NavLink to="/" active={isHome}>
            Trang chủ
          </NavLink>
          <Box>
            <Button
              id="courses-menu-button"
              aria-controls={open ? 'courses-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={open ? 'true' : undefined}
              onClick={handleMenuOpen}
              endIcon={<KeyboardArrowDownIcon />}
              sx={{
                textTransform: 'none',
                color: isCourses ? 'primary.main' : 'grey.700',
                textDecoration: isCourses ? 'underline' : 'none',
                fontWeight: isCourses ? 600 : 400,
                minWidth: 0,
                px: 0,
                '&:hover': { bgcolor: 'transparent', color: 'primary.main' },
              }}
            >
              Khóa học
            </Button>
            <Menu
              id="courses-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleMenuClose}
              MenuListProps={{ 'aria-labelledby': 'courses-menu-button' }}
              PaperProps={{ sx: { minWidth: 220, borderRadius: 2, mt: 1.5 } }}
            >
              {courseMenuItems.map((item) => (
                <MenuItem
                  key={item.to}
                  component={Link}
                  to={item.to}
                  onClick={handleMenuClose}
                  selected={isCourses && location.search === item.to.split('?')[1]}
                  sx={{
                    py: 1.5,
                    '&.Mui-selected': { bgcolor: 'action.selected' },
                  }}
                >
                  {item.label}
                  {item.new && (
                    <Chip
                      label="NEW"
                      size="small"
                      sx={{
                        ml: 1,
                        height: 20,
                        fontSize: '0.7rem',
                        bgcolor: 'secondary.main',
                        color: 'grey.900',
                      }}
                    />
                  )}
                </MenuItem>
              ))}
            </Menu>
          </Box>
          <NavLink to="/ve-codekids" active={isAbout}>
            Về CodeKids
          </NavLink>
          <NavLink to="/lien-he" active={isContact}>
            Liên hệ
          </NavLink>
        </Box>

        <Button
          variant="contained"
          component={Link}
          to="/#dang-ky-hoc-thu"
          sx={{ borderRadius: 2, bgcolor: 'secondary.main', color: 'grey.900', fontWeight: 700, '&:hover': { bgcolor: 'secondary.dark' } }}
        >
          Đăng ký học thử
        </Button>
      </Toolbar>
    </AppBar>
  )
}
