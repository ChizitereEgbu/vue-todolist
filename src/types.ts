export interface TodoDataType {
  name: string
  description: string
  id: string
  start: null
  end: null
  duration: number
  priority: string
  status: string
  archived: boolean
  isDefault: boolean
  parentId: null
  children: string
  owner: string
  tags: string
  completedAt: null | string
  createdAt: string
  updatedAt: string
}

export interface TodoMeta {
  page: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}
