import type { ReactNode } from 'react'

interface Column<T> {
  key: keyof T
  header: string
  render?: (row: T) => ReactNode
}

interface TableProps<T> {
  rows: T[]
  columns: Array<Column<T>>
}

export default function Table<T>({
  rows,
  columns,
}: TableProps<T>) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          {columns.map((column) => (
            <th
              key={String(column.key)}
              style={{ textAlign: 'left', borderBottom: '1px solid #e2e8f0', padding: '0.5rem' }}
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {columns.map((column) => (
              <td key={String(column.key)} style={{ borderBottom: '1px solid #f1f5f9', padding: '0.5rem' }}>
                {column.render
                  ? column.render(row)
                  : String((row as Record<string, unknown>)[String(column.key)] ?? '')}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
