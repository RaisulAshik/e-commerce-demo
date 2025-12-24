export interface AddressData {
    createdBy: string;
    addressId: number;
    fullName: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    district: string;
    state: string;
    country: string;
    pinCode: string;
    landMark: string;
    mobileNumber: string;
    alternateMobileNumber: string;
    isDefault?: boolean;
  }