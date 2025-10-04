import * as React from 'react';
import PropTypes from 'prop-types';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableFooter from '@mui/material/TableFooter';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import LastPageIcon from '@mui/icons-material/LastPage';

function TablePaginationActions(props) {
  const theme = useTheme();
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (event) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton onClick={handleFirstPageButtonClick} disabled={page === 0}>
        {theme.direction === 'rtl' ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton onClick={handleBackButtonClick} disabled={page === 0}>
        {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
      >
        {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
      >
        {theme.direction === 'rtl' ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </Box>
  );
}

TablePaginationActions.propTypes = {
  count: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  page: PropTypes.number.isRequired,
  rowsPerPage: PropTypes.number.isRequired,
};

function createData(name, calories, fat) {
  return { name, calories, fat };
}

const rows = [
  createData('filenumber 1', "30/08/2025", "30/08/2025"),
  createData('filenumber 2', "30/08/2025", "30/08/2025"),
  createData('filenumber 3', "30/08/2025", "30/08/2025"),
  createData('filenumber 4', "30/08/2025", "30/08/2025"),
  createData('filenumber 5', "30/08/2025", "30/08/2025"),
  createData('filenumber 6', "30/08/2025", "30/08/2025"),
  createData('filenumber 7', "30/08/2025", "30/08/2025"),
  createData('filenumber 8', "30/08/2025", "30/08/2025"),
  createData('filenumber 9', "30/08/2025", "30/08/2025"),
  createData('filenumber 10', "30/08/2025", "30/08/2025"),
  createData('filenumber 11', "30/08/2025", "30/08/2025"),
  createData('filenumber 12', "30/08/2025", "30/08/2025"),
  createData('filenumber 13', "30/08/2025", "30/08/2025"),
].sort((a, b) => (a.calories < b.calories ? -1 : 1));

export default function CustomPaginationActionsTable() {
  const [page, setPage] = React.useState(0);
  const rowsPerPage = 6; // fixo para 6

  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  return (
    <TableContainer
      component={Paper}
      sx={{
        boxShadow: 'none',
        border: 'none',
        color: 'var(--text-color-primary)', // <-- cor global
      }}
    >
      <Table
        sx={{
          minWidth: 500,
          borderCollapse: 'collapse',
          color: 'inherit', // garante herança
        }}
        aria-label="custom pagination table"
      >
        <TableBody>
          {(rowsPerPage > 0
            ? rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            : rows
          ).map((row) => (
            <TableRow key={row.name}>
              <TableCell
                component="th"
                scope="row"
                sx={{ borderBottom: '1px solid #ddd', color: 'inherit' }}
              >
                {row.name}
              </TableCell>
              <TableCell
                align="right"
                sx={{ borderBottom: '1px solid #ddd', color: 'inherit' }}
              >
                {row.calories}
              </TableCell>
              <TableCell
                align="right"
                sx={{ borderBottom: '1px solid #ddd', color: 'inherit' }}
              >
                {row.fat}
              </TableCell>
            </TableRow>
          ))}
          {emptyRows > 0 && (
            <TableRow style={{ height: 53 * emptyRows }}>
              <TableCell colSpan={3} sx={{ borderBottom: 'none', color: 'inherit' }} />
            </TableRow>
          )}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TablePagination
              rowsPerPageOptions={[]}
              colSpan={3}
              count={rows.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              ActionsComponent={TablePaginationActions}
              sx={{ color: 'inherit' }}
            />
          </TableRow>
        </TableFooter>
      </Table>
    </TableContainer>
  );
}
