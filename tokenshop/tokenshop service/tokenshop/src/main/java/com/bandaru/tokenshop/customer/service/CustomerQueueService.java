package com.bandaru.tokenshop.customer.service;

import com.bandaru.tokenshop.customer.dto.response.CustomerVendorResponseDto;
import com.bandaru.tokenshop.customer.dto.response.MyTokenResponseDto;
import com.bandaru.tokenshop.customer.dto.response.QueueStatusResponseDto;

import java.time.LocalDate;
import java.util.List;

public interface CustomerQueueService {

    /** Approved vendors customers can browse and book tokens with. */
    List<CustomerVendorResponseDto> listApprovedVendors();

    /** Live "now serving" / wait-time snapshot for a vendor's slot on a date (defaults to today). */
    QueueStatusResponseDto getQueueStatus(Long vendorId, LocalDate slotDate);

    /** Books the next AVAILABLE token in the vendor's slot for the given customer mobile number. */
    MyTokenResponseDto bookNextAvailableToken(Long vendorId, LocalDate slotDate, String customerMobileNumber);

    /** All active/past tokens booked by this customer mobile number, most recent first. */
    List<MyTokenResponseDto> listMyTokens(String customerMobileNumber);

    /** Cancels a token the customer previously booked, freeing it back up as AVAILABLE. */
    void cancelToken(Long tokenId, String customerMobileNumber);
}
