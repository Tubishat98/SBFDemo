
export type CaseCategoryType = {
    Id: string,
    Name: string,
}
export type CaseSubcategoryType = {
    Id: string,
    Name: string,
    CategoryId: string,
}

export type CaseType = {
    Title: string,
    TicketNumber: string,
    CaseCategory: string,
    CaseSubCategory: string,
    Status: string,
    Description: string,
}

export type CreateCaseType = {
    customerId: string,
    categoryId: string,
    subCategoryId: string,
    description: string,
    attachment?: string,
}