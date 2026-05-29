package com.mx.xia.model.response;


import java.io.Serializable;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.mx.xia.model.UserAlmacenVO;

import lombok.Data;
import lombok.Generated;

@Data
@Generated
public class XiaListUserAlmacenResponse implements Serializable{
	
	private static final long serialVersionUID = -8235155208083122068L;

	@JsonProperty("description")
	private String description;

	@JsonProperty("lisUserAlmacenVO")
	private List<UserAlmacenVO> listUserAlmacenVO;

}
