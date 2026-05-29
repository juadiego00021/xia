package com.mx.xia.service.business.impl;

import java.io.IOException;
import java.text.DecimalFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Base64;
import java.util.Calendar;
import java.util.Collection;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.TimeZone;
import java.util.stream.Collectors;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.util.Base64Utils;
import org.springframework.web.multipart.MultipartFile;

import com.mx.xia.entity.AlmCarga;
import com.mx.xia.entity.AlmCargaProd;
import com.mx.xia.entity.AlmCargaStock;
import com.mx.xia.entity.Impuesto;
import com.mx.xia.entity.ImpuestoGpo;
import com.mx.xia.entity.ImpuestoGpoRel;
import com.mx.xia.entity.ImpuestoProdGpo;
import com.mx.xia.entity.ListaPrecioEntity;
import com.mx.xia.entity.LuAlmacenEntity;
import com.mx.xia.entity.LuFabricanteEntity;
import com.mx.xia.entity.LuImagenEntity;
import com.mx.xia.entity.LuMarcaEntity;
import com.mx.xia.entity.LuPresentacionEntity;
import com.mx.xia.entity.LuProductoEntity;
import com.mx.xia.entity.LuSegmentoEntity;
import com.mx.xia.entity.LuSubUnidadEntity;
import com.mx.xia.entity.LuUnidadEntity;
import com.mx.xia.entity.UserAlmacen;
import com.mx.xia.exception.BadRequestException;
import com.mx.xia.exception.RecordNotFoundException;
import com.mx.xia.exception.UserNotFoundException;
import com.mx.xia.model.StockAlmVO;
import com.mx.xia.model.UserAlmacenVO;
import com.mx.xia.model.AlmDetalleVO;
import com.mx.xia.model.DesImpuestoGpoRelVO;
import com.mx.xia.model.ImpuestoGpoRelVO;
import com.mx.xia.model.ImpuestoGpoVO;
import com.mx.xia.model.ImpuestoProdGpoVO;
import com.mx.xia.model.ImpuestoVO;
import com.mx.xia.model.ListaPrecioVO;
import com.mx.xia.model.LuFabricanteVO;
import com.mx.xia.model.LuImagenVO;
import com.mx.xia.model.LuMarcaVO;
import com.mx.xia.model.LuPresentacionVO;
import com.mx.xia.model.LuProductoVO;
import com.mx.xia.model.LuSegmentoVO;
import com.mx.xia.model.LuSubUnidadVO;
import com.mx.xia.model.LuUnidadVO;
import com.mx.xia.model.ProdSalesVO;
import com.mx.xia.model.AlmCargaProdVO;
import com.mx.xia.model.AlmDetalleCargaVO;
import com.mx.xia.model.response.XiaMarcaListResponse;
import com.mx.xia.model.response.XiaMarcaResponse;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.model.response.XiaSegmentoListResponse;
import com.mx.xia.model.response.XiaSegmentoResponse;
import com.mx.xia.model.response.XiaSubUnidadListResponse;
import com.mx.xia.model.response.XiaSubUnidadResponse;
import com.mx.xia.model.response.XiaUnidadListResponse;
import com.mx.xia.model.response.XiaUnidadResponse;
import com.mx.xia.model.response.XiaUserAlmacenResponse;
import com.mx.xia.model.response.XiaPresentacionListResponse;
import com.mx.xia.model.response.XiaPresentacionResponse;
import com.mx.xia.model.response.XiaProdSalesListResponse;
import com.mx.xia.model.response.XiaProductoListResponse;
import com.mx.xia.model.response.XiaProductoResponse;
import com.mx.xia.model.response.XiaAlmCargaRequest;
import com.mx.xia.model.response.XiaAlmCargaResponse;
import com.mx.xia.model.response.XiaAlmMovimientoCargaResponse;
import com.mx.xia.model.response.XiaAlmStockCargaResponse;
import com.mx.xia.model.response.XiaAlmMovimientoResponse;
import com.mx.xia.model.response.XiaFabricanteListResponse;
import com.mx.xia.model.response.XiaFabricanteResponse;
import com.mx.xia.model.response.XiaImagenResponse;
import com.mx.xia.model.response.XiaImpuestoResponse;
import com.mx.xia.model.response.XiaListImageResponse;
import com.mx.xia.model.response.XiaListPrecioListResponse;
import com.mx.xia.model.response.XiaListPrecioResponse;
import com.mx.xia.model.response.XiaListUserAlmacenResponse;
import com.mx.xia.repository.AlmCargaProdRepository;
import com.mx.xia.repository.AlmCargaRepository;
import com.mx.xia.repository.AlmCargaStockRepository;
import com.mx.xia.repository.FabricanteRepository;
import com.mx.xia.repository.ImageRepository;
import com.mx.xia.repository.ImpuestoGpoRelRepository;
import com.mx.xia.repository.ImpuestoGpoRepository;
import com.mx.xia.repository.ImpuestoProdGpoRepository;
import com.mx.xia.repository.ImpuestoRepository;
import com.mx.xia.repository.ListaPrecioRepository;
import com.mx.xia.repository.MarcaRepository;
import com.mx.xia.repository.PresentacionRepository;
import com.mx.xia.repository.ProductoRepository;
import com.mx.xia.repository.SegmentoRepository;
import com.mx.xia.repository.SubUnidadRepository;
import com.mx.xia.repository.TransacAlmacenRepository;
import com.mx.xia.repository.UnidadRepository;
import com.mx.xia.repository.UserAlmacenRepository;
import com.mx.xia.service.business.BusinessServices;
import com.mx.xia.util.ServiceNotifications;
import com.mx.xia.util.TypeActions;
import com.mx.xia.util.UtilValidator;



@Service
public class BusinessServiceImpl implements BusinessServices{
	
	@Autowired
	private FabricanteRepository fabricanteRepository;
	
	@Autowired
	private PresentacionRepository presentacionRepository;
	
	@Autowired
	private MarcaRepository marcaRepository;
	
	@Autowired
	private SegmentoRepository segmentoRepository;
	
	@Autowired
	private UnidadRepository unidadRepository;
	
	@Autowired
	private SubUnidadRepository subUnidadRepository;
	
	@Autowired
	private ProductoRepository productoRepository;
	
	@Autowired
	private UtilValidator validator;
	
	@Autowired
	private ListaPrecioRepository listaPrecioRepository;
	
	@Autowired
	private ImageRepository imageRepository;
	
	@Autowired
	private AlmCargaRepository almCargaRepository;
	
	@Autowired
	private AlmCargaProdRepository almCargaProdRepository;

	@Autowired
	private AlmCargaStockRepository almCargaStockRepository;
	
	@Autowired
	private TransacAlmacenRepository transacAlmacenRepository;
	
	@Autowired
	private UserAlmacenRepository userAlmacenRepository;
	
	@Autowired
	private ImpuestoRepository impuestoRepository;
	
	@Autowired
	private ImpuestoGpoRepository impuestoGpoRepository;
	
	@Autowired
	private ImpuestoGpoRelRepository impuestoGpoRelRepository;
	
	@Autowired
	private ImpuestoProdGpoRepository impuestoProdGpoRepository;
	
	@Override
	public XiaFabricanteListResponse getListFabricante() {
		
		XiaFabricanteListResponse response = new XiaFabricanteListResponse();
		
		List<LuFabricanteEntity> list = fabricanteRepository.findAll();
		
		List<LuFabricanteVO> result = list.stream().filter(p -> p.getId() > 0 )
				.map( p -> new LuFabricanteVO( p.getId(), p.getProfteCodigo(), p.getProfteDescripcion(),
						p.getsControl(), p.getsFecha(), p.getsUsuario() ))
				.collect(Collectors.toList());
		response.setDescription(ServiceNotifications.HPXIAXIAMEX004.message());
		response.setLuFabricanteVOs(result);
		
		return response;
	}

	@Override
	public XiaFabricanteResponse saveFabricante(LuFabricanteVO input) {
		
		if(validator.isFabricanteEmpty(input)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaFabricanteResponse response = new XiaFabricanteResponse();
		
		LuFabricanteEntity entity = new LuFabricanteEntity();
		
		BeanUtils.copyProperties(input, entity);
		entity.setsFecha(new Date());
		
		
		entity = fabricanteRepository.save(entity);

		BeanUtils.copyProperties(entity, input);
		
		
		response.setId(input.getId());
		response.setLuFabricanteVO(input);
		
		return response;
	}
	
	@Override
	public XiaRemoveResponse removeFabricante(LuFabricanteVO input) {
		
		if(validator.isIdEmpty(input.getId())) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaRemoveResponse response = new XiaRemoveResponse();
		
		LuFabricanteEntity entity = new LuFabricanteEntity();
		entity.setId(input.getId());

		fabricanteRepository.delete(entity);
		
		response.setId(input.getId());
		response.setDecription(ServiceNotifications.HPXIAXIAMEX003.message());
		return response;
	}
	
	@Override
	public XiaFabricanteResponse updateFabricante(LuFabricanteVO input) {
		
		if(validator.isFabricanteEmpty(input)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaFabricanteResponse response = new XiaFabricanteResponse();
		
		LuFabricanteEntity entity = new LuFabricanteEntity();
		
		BeanUtils.copyProperties(input, entity);
		entity.setsFecha(new Date());
		
		
		entity = fabricanteRepository.save(entity);

		BeanUtils.copyProperties(entity, input);
		
		
		response.setId(input.getId());
		response.setLuFabricanteVO(input);
		
		return response;
	}

	@Override
	public XiaPresentacionListResponse getListPresentaciones() {
		XiaPresentacionListResponse response = new XiaPresentacionListResponse();
		
		List<LuPresentacionEntity> list = presentacionRepository.findAll();
		
		List<LuPresentacionVO> result = list.stream().filter(p -> p.getId() > 0 )
				.map( p -> new LuPresentacionVO( p.getId(), p.getPropreCodigo(), p.getPropreDescripcion(),
						p.getsControl(), p.getsFecha(), p.getsUsuario() ))
				.collect(Collectors.toList());
		response.setDescription(ServiceNotifications.HPXIAXIAMEX006.message());
		response.setLuPresentacionVOs(result);
		
		return response;
	}

	@Override
	public XiaMarcaListResponse getListMarcas() {
		
		XiaMarcaListResponse response = new XiaMarcaListResponse();
		
		List<LuMarcaEntity> list = marcaRepository.findAll();
		
		List<LuMarcaVO> result = list.stream().filter(p -> p.getId() > 0 )
				.map( p -> new LuMarcaVO( p.getId(), p.getPromarCodigo(), p.getPromarDescripcion(),
						p.getsControl(), p.getsFecha(), p.getsUsuario() ))
				.collect(Collectors.toList());
		response.setDescription(ServiceNotifications.HPXIAXIAMEX007.message());
		response.setLuMarcaVOs(result);
		
		return response;
	}
	
	@Override
	public XiaSegmentoListResponse getListSegmento() {
		
		XiaSegmentoListResponse response = new XiaSegmentoListResponse();
		
		List<LuSegmentoEntity> list = segmentoRepository.findAll();
		
		List<LuSegmentoVO> result = list.stream().filter(p -> p.getId() > 0 )
				.map( p -> new LuSegmentoVO( p.getId(), p.getProsegCodigo(), p.getProsegDescripcion(),
						p.getsControl(), p.getsFecha(), p.getsUsuario() ))
				.collect(Collectors.toList());
		response.setDescription(ServiceNotifications.HPXIAXIAMEX007.message());
		response.setLuSegmentoVOs(result);
		
		return response;
	}
	
	@Override
	public XiaUnidadListResponse getListUnidad() {
		
		XiaUnidadListResponse response = new XiaUnidadListResponse();
		
		List<LuUnidadEntity> list = unidadRepository.findAll();
		
		List<LuUnidadVO> result = list.stream().filter(p -> p.getId() > 0 )
				.map( p -> new LuUnidadVO( p.getId(), p.getProundCodigo(), p.getProundDescripcion(),
						p.getsControl(), p.getsFecha(), p.getsUsuario() ))
				.collect(Collectors.toList());
		response.setDescription(ServiceNotifications.HPXIAXIAMEX007.message());
		response.setLuUnidadVOs(result);
		
		return response;
	}
	
	@Override
	public XiaProductoListResponse getListProducto() {
		
		XiaProductoListResponse response = new XiaProductoListResponse();
		
		List<LuProductoEntity> list = productoRepository.findAll();
		
		List<LuProductoVO> result = list.stream().filter(p -> p.getId() > 0 )
				.map( p -> {
						LuProductoVO prod = new LuProductoVO();
						BeanUtils.copyProperties(p, prod);
						return prod;
				})
				.collect(Collectors.toList());
		response.setDescription(ServiceNotifications.HPXIAXIAMEX007.message());
		response.setLuProductoVOs(result);;
		
		return response;
	}
	
	@Override
	public XiaProductoListResponse getListProductoPagination(int page, int size) {
		
		XiaProductoListResponse response = new XiaProductoListResponse();
		Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
		Page<LuProductoEntity> list = productoRepository.findAll(pageable);
		
		List<LuProductoVO> result = list.stream().filter(p -> p.getId() > 0 )
				.map( p -> {
						LuProductoVO prod = new LuProductoVO();
						BeanUtils.copyProperties(p, prod);
						return prod;
				})
				.collect(Collectors.toList());
		response.setDescription(ServiceNotifications.HPXIAXIAMEX007.message());
		response.setLuProductoVOs(result);;
		
		return response;
	}

	@Override
	public XiaPresentacionResponse savePresentacion(LuPresentacionVO input) {
		if(validator.isPresentacionEmpty(input)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaPresentacionResponse response = new XiaPresentacionResponse();
		
		LuPresentacionEntity result = new LuPresentacionEntity();
		BeanUtils.copyProperties(input, result );
		result.setsFecha(new Date());
		
		result = presentacionRepository.save(result);
		BeanUtils.copyProperties(result, input );
		
		
		response.setId(input.getId());
		response.setLuPresentacionVO(input);
		
		return response;
	}

	@Override
	public XiaMarcaResponse saveMarca(LuMarcaVO input) {
		if(validator.isMarcaEmpty(input)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaMarcaResponse response = new XiaMarcaResponse();
		
		LuMarcaEntity result = new LuMarcaEntity();
		BeanUtils.copyProperties(input, result );
		result.setsFecha(new Date());
		
		result = marcaRepository.save(result);
		BeanUtils.copyProperties(result, input );
		
		
		response.setId(input.getId());
		response.setLuMarcaVO(input);
		
		return response;
	}
	
	@Override
	public XiaSegmentoResponse saveSegmento(LuSegmentoVO input) {
		if(validator.isSegmentoEmpty(input)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaSegmentoResponse response = new XiaSegmentoResponse();
		
		LuSegmentoEntity result = new LuSegmentoEntity();
		BeanUtils.copyProperties(input, result );
		result.setsFecha(new Date());
		
		result = segmentoRepository.save(result);
		BeanUtils.copyProperties(result, input );
		
		
		response.setId(input.getId());
		response.setLuSegmentoVO(input);
		
		return response;
	}
	
	@Override
	public XiaUnidadResponse saveUnidad(LuUnidadVO input) {
		if(validator.isUnidadEmpty(input)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaUnidadResponse response = new XiaUnidadResponse();
		
		LuUnidadEntity result = new LuUnidadEntity();
		BeanUtils.copyProperties(input, result );
		result.setsFecha(new Date());
		
		result = unidadRepository.save(result);
		BeanUtils.copyProperties(result, input );
		
		
		response.setId(input.getId());
		response.setLuUnidadVOVO(input);
		
		return response;
	}

	@Override
	public XiaProductoResponse saveProducto(LuProductoVO input) {
		if(validator.isProductoEmpty(input)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaProductoResponse response = new XiaProductoResponse();
		
		LuProductoEntity result = new LuProductoEntity();
		BeanUtils.copyProperties(input, result );
		result.setsFecha(new Date());
		
		result = productoRepository.save(result);
		BeanUtils.copyProperties(result, input );
		
		
		response.setId(input.getId());
		response.setLuProductoVO(input);
		
		return response;
	}
	
	
	@Override
	public XiaProductoResponse updateProducto(LuProductoVO input) {
		if(validator.isUpdateProductoEmpty(input)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaProductoResponse response = new XiaProductoResponse();
		
		LuProductoEntity result = new LuProductoEntity();
		BeanUtils.copyProperties(input, result );
		result.setsFecha(new Date());
		
		result = productoRepository.save(result);
		BeanUtils.copyProperties(result, input );
		
		
		response.setId(input.getId());
		response.setLuProductoVO(input);
		
		return response;
	}
	@Override
	public XiaRemoveResponse removePresentacion(LuPresentacionVO input) {
		if(validator.isIdEmpty(input.getId())) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaRemoveResponse response = new XiaRemoveResponse();
		
		LuPresentacionEntity entity = new LuPresentacionEntity();
		entity.setId(input.getId());

		presentacionRepository.delete(entity);
		
		response.setId(input.getId());
		response.setDecription(ServiceNotifications.HPXIAXIAMEX003.message());
		return response;
	}

	@Override
	public XiaRemoveResponse removeMarca(LuMarcaVO input) {
		if(validator.isIdEmpty(input.getId())) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaRemoveResponse response = new XiaRemoveResponse();
		
		LuMarcaEntity marca = new LuMarcaEntity();
		marca.setId(input.getId());

		marcaRepository.delete(marca);
		
		response.setId(input.getId());
		response.setDecription(ServiceNotifications.HPXIAXIAMEX003.message());
		return response;
	}
	
	@Override
	public XiaRemoveResponse removeSegmento(LuSegmentoVO input) {
		if(validator.isIdEmpty(input.getId())) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaRemoveResponse response = new XiaRemoveResponse();
		
		LuSegmentoEntity segmento = new LuSegmentoEntity();
		segmento.setId(input.getId());

		segmentoRepository.delete(segmento);
		
		response.setId(input.getId());
		response.setDecription(ServiceNotifications.HPXIAXIAMEX003.message());
		return response;
	}
	
	@Override
	public XiaRemoveResponse removeUnidad(LuUnidadVO input) {
		if(validator.isIdEmpty(input.getId())) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaRemoveResponse response = new XiaRemoveResponse();
		
		LuUnidadEntity unidad = new LuUnidadEntity();
		unidad.setId(input.getId());

		unidadRepository.delete(unidad);
		
		response.setId(input.getId());
		response.setDecription(ServiceNotifications.HPXIAXIAMEX003.message());
		return response;
	}
	
	@Override
	public XiaRemoveResponse removeProducto(LuProductoVO input) {
		if(validator.isIdEmpty(input.getId())) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaRemoveResponse response = new XiaRemoveResponse();
		
		LuProductoEntity producto = new LuProductoEntity();
		producto.setId(input.getId());

		productoRepository.delete(producto);
		
		response.setId(input.getId());
		response.setDecription(ServiceNotifications.HPXIAXIAMEX003.message());
		return response;
	}

	@Override
	public XiaProductoListResponse getListWholeProducto() {
		XiaProductoListResponse response = new XiaProductoListResponse();
		
		List<Object[]> list = productoRepository.getWholeProducts();
		
		List<LuProductoVO> result = new ArrayList<LuProductoVO>();
		
		result = list.stream().filter(p -> p != null )
				.map( p -> {
					
					LuProductoVO prod = new LuProductoVO();
					
					BeanUtils.copyProperties(p[0], prod);
										
					LuFabricanteVO fabricante = new LuFabricanteVO();
					BeanUtils.copyProperties((LuFabricanteEntity) p[1], fabricante);
					
					LuMarcaVO marca = new LuMarcaVO();
					BeanUtils.copyProperties((LuMarcaEntity) p[2], marca);
					
					LuPresentacionVO presentacion = new LuPresentacionVO();
					BeanUtils.copyProperties((LuPresentacionEntity) p[3], presentacion);
					
					LuSegmentoVO segmento = new LuSegmentoVO();
					BeanUtils.copyProperties((LuSegmentoEntity) p[4], segmento);
					
					LuUnidadVO unidad = new LuUnidadVO();
					BeanUtils.copyProperties((LuUnidadEntity) p[5], unidad);
					
					LuSubUnidadVO sub = new LuSubUnidadVO();
					BeanUtils.copyProperties((LuSubUnidadEntity) p[6], sub);
					
					prod.setLuFabricanteVO(fabricante);
					prod.setLuMarcaVO(marca);
					prod.setLuPresentacionVO(presentacion);
					prod.setLuSegmentoVO(segmento);
					prod.setLuUnidadVO(unidad);
					prod.setLuSubUnidadVO(sub);
					
					return prod;
				})
				.collect(Collectors.toList());
		
		
//		Comparator<LuProductoVO> orderId = (LuProductoVO a, LuProductoVO b) -> Integer.valueOf(a.getId()).compareTo(b.getId());
//		
//		Collections.sort(result, orderId);
		
		response.setDescription(ServiceNotifications.HPXIAXIAMEX007.message());

		response.setLuProductoVOs(result);
		
		return response;
	}
	
	@Override
	public XiaProdSalesListResponse getListProdSales(int idAlm, String barcode) {
		
		XiaProdSalesListResponse response = new XiaProdSalesListResponse();
		

		List<AlmCargaStock> stock = almCargaStockRepository.getAlmStock(idAlm);
		
		List<AlmCargaStock> stockResponse = new ArrayList();
		
		if((barcode != null && barcode != "") && !barcode.equals("0")) {
			
			
//			Pageable pageable = PageRequest.of(0, 1, Sort.by("id").descending());
			List<LuProductoEntity> prodBarcode = productoRepository.getProductoByBarcode(barcode, idAlm);
			
			if(!prodBarcode.isEmpty()) {
				for (AlmCargaStock almCargaStock : stock) {
					for (LuProductoEntity prod : prodBarcode) {
						if(almCargaStock.getIdProd() == prod.getId()) {
							
							stockResponse.add(almCargaStock);
						}
					}
				}				
			}
			
			if(prodBarcode == null) {
				
				throw new RecordNotFoundException(ServiceNotifications.ERRXIAXIAMEX004.message().toString());
			}
		}
		
		if(stockResponse.isEmpty()) {
			
			for (AlmCargaStock almCargaStock : stock) {
					
					stockResponse.add(almCargaStock);

			}	
//			throw new RecordNotFoundException(ServiceNotifications.ERRXIAXIAMEX004.message().toString());
		}
		
		List<ProdSalesVO> prodSalesVOs = stockResponse.stream().filter(p -> p.getIdAlm() > 0)
			.map( p -> {
				ProdSalesVO prodSalesVO = new ProdSalesVO();
				
				prodSalesVO.setId(p.getId());
				prodSalesVO.setCodigoSku(p.getCodigoSku());
				prodSalesVO.setIdAlm(p.getIdAlm());
				DecimalFormat df = new DecimalFormat("#.00");
				prodSalesVO.setStockAct(new Double(df.format(p.getStockAct())));
				prodSalesVO.setStockMax(p.getStockMax());
				prodSalesVO.setStockMin(p.getStockMin());
				
				Object[] list = productoRepository.getProductById(p.getIdProd());
				Object[] obj = (Object[]) list[0];
				//Optional<LuProductoEntity> prod = productoRepository.findById(p.getIdProd());
				
				LuProductoVO prod = new LuProductoVO();
				BeanUtils.copyProperties(obj[0], prod);
				prodSalesVO.setIdProd(prod.getId());
				prodSalesVO.setDesCortaProd(prod.getProducDesccorta());
				prodSalesVO.setDesLargaProd(prod.getProducDescripcion());
				prodSalesVO.setFacConvert(prod.getProducFactconver1());
				prodSalesVO.setProducCodbarras(prod.getProducCodbarras());
				prodSalesVO.setProducCodigo(prod.getProducCodigo());
				
				LuFabricanteVO fabricante = new LuFabricanteVO();
				BeanUtils.copyProperties(obj[1], fabricante);
				prodSalesVO.setLuFabricanteVO(fabricante);
				
				LuMarcaVO marca = new LuMarcaVO();
				BeanUtils.copyProperties(obj[2], marca);
				prodSalesVO.setLuMarcaVO(marca);
				
				LuPresentacionVO presentacion = new LuPresentacionVO();
				BeanUtils.copyProperties(obj[3], presentacion);
				prodSalesVO.setLuPresentacionVO(presentacion);
				
				LuSegmentoVO segmento = new LuSegmentoVO();
				BeanUtils.copyProperties(obj[4], segmento);
				prodSalesVO.setLuSegmentoVO(segmento);
				
				//Optional<LuUnidadEntity> unidadEntity = unidadRepository.findById(prod.get().getIdUnidadMedida());
				LuUnidadVO unidad = new LuUnidadVO();
				BeanUtils.copyProperties(obj[5], unidad);
				prodSalesVO.setIdUnidadMedida(unidad.getId());
				prodSalesVO.setUnidadMedidaDes(unidad.getProundDescripcion());
				
				//Optional<LuSubUnidadEntity> sub = subUnidadRepository.findById(prod.get().getIdSubUnidadMedida());
				LuSubUnidadVO subUnidad = new LuSubUnidadVO();
				BeanUtils.copyProperties(obj[6], subUnidad);
				prodSalesVO.setIdSubUnidadMedida(subUnidad.getId());
				prodSalesVO.setSubUnidadMedidaDes(subUnidad.getProundDescripcion());
				
				ListaPrecioEntity lprecio = listaPrecioRepository.getPrecioByProductId(prod.getId());
				
				if(lprecio != null) {
					ListaPrecioVO precio = new ListaPrecioVO();
					BeanUtils.copyProperties(lprecio, precio);
					prodSalesVO.setListaPrecioVO(precio);
				}
				
				return prodSalesVO;
				
			}).collect(Collectors.toList());	
		
		response.setStatus("OK");
		response.setProdSalesVOs(prodSalesVOs);
		
		return response;
	}
	

	@Override
	public XiaProdSalesListResponse getListProdSalesDesc(int idAlm, String description) {
		
		XiaProdSalesListResponse response = new XiaProdSalesListResponse();
		
		List<AlmCargaStock> stock = almCargaStockRepository.getAlmStock(idAlm);
		
		List<AlmCargaStock> stockResponse = new ArrayList();
		
		if((description != null && description != "") && !description.equals("0")) {
			
			List<LuProductoEntity> prodDesc = productoRepository.getAllDescription(description);
			
			if(prodDesc != null) {
				for (AlmCargaStock almCargaStock : stock) {
					for (LuProductoEntity prod : prodDesc) {
						if(almCargaStock.getIdProd() == prod.getId()) {
							stockResponse.add(almCargaStock);
							break;
						}
					}
				}				
			}
			if(stockResponse.size() > 1) {
				
				throw new RecordNotFoundException(ServiceNotifications.ERRXIAXIAMEX004.message().toString());
			}
		}
		
		if(stockResponse.isEmpty()) {
			
			throw new RecordNotFoundException(ServiceNotifications.ERRXIAXIAMEX004.message().toString());
		}
		
		List<ProdSalesVO> prodSalesVOs = prodSalesVOs(stockResponse);
		
		response.setStatus("OK");
		response.setProdSalesVOs(prodSalesVOs);
		
		return response;
	}
	
	@Override
	public XiaProdSalesListResponse getListProdSalesSku(int idAlm, String sku) {
		
		XiaProdSalesListResponse response = new XiaProdSalesListResponse();
		
		List<AlmCargaStock> stock = almCargaStockRepository.getAlmStock(idAlm);
		
		List<AlmCargaStock> stockResponse = new ArrayList();
		
		if((sku != null && sku != "") && !sku.equals("0")) {
			
			LuProductoEntity prodSku = productoRepository.getBySku(sku);
			
			if(prodSku != null) {
				for (AlmCargaStock almCargaStock : stock) {
					if(almCargaStock.getIdProd() == prodSku.getId()) {
						stockResponse.add(almCargaStock);
						break;
					}
				}				
			}
			if(stockResponse.size() > 1) {
				
				throw new RecordNotFoundException(ServiceNotifications.ERRXIAXIAMEX004.message().toString());
			}
		}
		
		if(stockResponse.isEmpty()) {
			
			throw new RecordNotFoundException(ServiceNotifications.ERRXIAXIAMEX004.message().toString());
		}
		
		List<ProdSalesVO> prodSalesVOs = prodSalesVOs(stockResponse);
		
		response.setStatus("OK");
		response.setProdSalesVOs(prodSalesVOs);
		
		return response;
	}

	@Override
	public XiaProductoListResponse getAllProductoDesc(LuProductoVO input) {
		
		XiaProductoListResponse response = new XiaProductoListResponse();
		
		List<LuProductoEntity> list = productoRepository.getAllDescription(input.getProducDesccorta());
		
		List<LuProductoVO> result = new ArrayList<LuProductoVO>();
		
		result = list.stream().filter(p -> p != null )
				.map( p -> {
					
					LuProductoVO prod = new LuProductoVO();
					
					BeanUtils.copyProperties(p, prod);
										
//					LuFabricanteVO fabricante = new LuFabricanteVO();
//					BeanUtils.copyProperties((LuFabricanteEntity) p[1], fabricante);
//					
//					LuMarcaVO marca = new LuMarcaVO();
//					BeanUtils.copyProperties((LuMarcaEntity) p[2], marca);
//					
//					LuPresentacionVO presentacion = new LuPresentacionVO();
//					BeanUtils.copyProperties((LuPresentacionEntity) p[3], presentacion);
//					
//					LuSegmentoVO segmento = new LuSegmentoVO();
//					BeanUtils.copyProperties((LuSegmentoEntity) p[4], segmento);
//					
//					LuUnidadVO unidad = new LuUnidadVO();
//					if(p[5] != null)
//					BeanUtils.copyProperties((LuUnidadEntity) p[5], unidad);
//					
//					prod.setLuFabricanteVO(fabricante);
//					prod.setLuMarcaVO(marca);
//					prod.setLuPresentacionVO(presentacion);
//					prod.setLuSegmentoVO(segmento);
//					prod.setLuUnidadVO(unidad);
					
					return prod;
				})
				.collect(Collectors.toList());
		
		response.setDescription(ServiceNotifications.HPXIAXIAMEX007.message());
		response.setLuProductoVOs(result);
		
		return response;
	}
	
	@Override
	public XiaProductoListResponse getBarcode(LuProductoVO input) {
		
		XiaProductoListResponse response = new XiaProductoListResponse();
		
		List<LuProductoEntity> list = productoRepository.getBarcode(input.getProducCodbarras());
		
		List<LuProductoVO> result = new ArrayList<LuProductoVO>();
		
		result = list.stream().filter(p -> p != null )
				.map( p -> {
					
					LuProductoVO prod = new LuProductoVO();					
					BeanUtils.copyProperties(p, prod);													
					return prod;
				})
				.collect(Collectors.toList());
		
		response.setDescription(ServiceNotifications.HPXIAXIAMEX007.message());
		response.setLuProductoVOs(result);
		
		return response;
	}
	
	@Override
	public XiaProductoListResponse getSku(LuProductoVO input) {
		
		XiaProductoListResponse response = new XiaProductoListResponse();
		
		List<LuProductoEntity> list = productoRepository.getSku(input.getProducCodigo());
		
		List<LuProductoVO> result = new ArrayList<LuProductoVO>();
		
		result = list.stream().filter(p -> p != null )
				.map( p -> {
					
					LuProductoVO prod = new LuProductoVO();					
					BeanUtils.copyProperties(p, prod);													
					return prod;
				})
				.collect(Collectors.toList());
		
		response.setDescription(ServiceNotifications.HPXIAXIAMEX007.message());
		response.setLuProductoVOs(result);
		
		return response;
	}

	@Override
	public XiaListPrecioListResponse getListPrecio() {
		XiaListPrecioListResponse response = new XiaListPrecioListResponse();
		
		List<Object[]> list = listaPrecioRepository.getListPrecioProducts();
		
		List<ListaPrecioVO> result = list.stream().filter(p -> p != null )
				.map( p -> {
					
					ListaPrecioVO precio = new ListaPrecioVO();
					
					BeanUtils.copyProperties(p[0], precio);
										
					LuProductoVO prod = new LuProductoVO();
					BeanUtils.copyProperties(p[1], prod);
					
					precio.setLuProductoVO(prod);
					
					return precio;
				})
				.collect(Collectors.toList());
		response.setDescription(ServiceNotifications.HPXIAXIAMEX007.message());
		response.setListaPrecioVO(result);
		
		return response;
	}

	@Override
	public XiaListPrecioResponse saveListPrecio(ListaPrecioVO input) {
		if(validator.isListPrecioEmpty(input)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaListPrecioResponse response = new XiaListPrecioResponse();
		
		ListaPrecioEntity result = new ListaPrecioEntity();
		BeanUtils.copyProperties(input, result );
		result.setsFecha(new Date());
		
		result = listaPrecioRepository.save(result);
		BeanUtils.copyProperties(result, input );
		
		
		response.setIdListaPrecio(input.getIdListaPrecio());
		response.setListaPrecioVO(input);
		
		return response;
	}

	@Override
	public XiaRemoveResponse removeListPrecio(ListaPrecioVO input) {
		if(validator.isIdEmpty(input.getIdListaPrecio())) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaRemoveResponse response = new XiaRemoveResponse();
		
		ListaPrecioEntity listaP = new ListaPrecioEntity();
		listaP.setIdListaPrecio(input.getIdListaPrecio());

		listaPrecioRepository.delete(listaP);
		
		response.setId(input.getIdListaPrecio());
		response.setDecription(ServiceNotifications.HPXIAXIAMEX003.message());
		return response;
	}

	@Override
	public XiaListPrecioListResponse getListPrecioProducts(LuProductoVO input) {
		
		XiaListPrecioListResponse response = new XiaListPrecioListResponse();
		
		List<Object[]> list = listaPrecioRepository.getListPrecioProducts(input.getProducDesccorta());
		
		List<ListaPrecioVO> result = new ArrayList<ListaPrecioVO>();
		
		result = list.stream().filter(p -> p != null )
				.map( p -> {
					
					ListaPrecioVO precio = new ListaPrecioVO();
					
					BeanUtils.copyProperties(p[0], precio);
										
					LuProductoVO prod = new LuProductoVO();
					BeanUtils.copyProperties(p[1], prod);
					
					precio.setLuProductoVO(prod);
					
					return precio;
				})
				.collect(Collectors.toList());
		
		response.setDescription(ServiceNotifications.HPXIAXIAMEX007.message());
		response.setListaPrecioVO(result);
		
		return response;
	}

	@Override
	public XiaListPrecioResponse getPrecioById(ListaPrecioVO input) {
		if(validator.isIdEmpty(input.getIdproducto())) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		ListaPrecioEntity result = listaPrecioRepository.getPrecioByProductId(input.getIdproducto());
		
		if(result == null) {
			throw new BadRequestException(ServiceNotifications.HPXIAXIAMEX008.message());
		}
		
		Optional<LuProductoEntity> prod = productoRepository.findById(input.getIdproducto());
		
		if(!prod.isPresent()) {
			throw new BadRequestException(ServiceNotifications.HPXIAXIAMEX008.message());
		}
		
		ListaPrecioVO precio = new ListaPrecioVO();
		BeanUtils.copyProperties(result, precio);
		LuProductoVO prodVo = new LuProductoVO();
		BeanUtils.copyProperties(prod.get(), prodVo);
		precio.setLuProductoVO(prodVo);
		XiaListPrecioResponse response = new XiaListPrecioResponse();
		
		response.setIdListaPrecio(precio.getIdListaPrecio());
		response.setListaPrecioVO(precio);
		return response;
	}

	@Override
	public XiaProductoResponse getProductoById(LuProductoVO input) {
		if(validator.isIdEmpty(input.getId())) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		Optional<LuProductoEntity> prod = productoRepository.findById(input.getId());
		
		if(!prod.isPresent()) {
			throw new BadRequestException(ServiceNotifications.HPXIAXIAMEX008.message());
		}
		
		XiaProductoResponse response = new XiaProductoResponse();
		LuProductoVO prodVo = new LuProductoVO();
		BeanUtils.copyProperties(prod.get(), prodVo);
		response.setId(prodVo.getId());
		response.setLuProductoVO(prodVo);
		
		return response;
	}

	@Override
	public XiaImagenResponse upload(MultipartFile imagen, LuImagenVO input) {
		
		XiaImagenResponse response = new XiaImagenResponse();
		 
		if(validator.isImagenEmpty(input, imagen)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		input.setSFecha(new Date());
		try {
			input.setImagen(imagen.getBytes());
		} catch (IOException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		
		LuImagenEntity entity = new LuImagenEntity();
		BeanUtils.copyProperties(input, entity);
		
		imageRepository.save(entity);
		response.setStatus("OK");
		return response;
	}

	@Override
	public XiaListImageResponse getAll(int page, int size) {
		XiaListImageResponse response = new XiaListImageResponse();
		int count = (int)imageRepository.count();
		response.setCount(count);
		Pageable pageable = PageRequest.of(page, size, Sort.by("idProduct").ascending());
		Page<LuImagenEntity> list = imageRepository.findAll(pageable);
		
		List<LuImagenVO> result = list.stream().filter(p -> p.getId() > 0 )
				.map( p -> {
						LuImagenVO prod = new LuImagenVO();
						BeanUtils.copyProperties(p, prod);
						prod.setImagenB64(new String(Base64.getEncoder().encode(prod.getImagen())));
						prod.setImagen(null);
						return prod;
				})
				.collect(Collectors.toList());
		response.setLuImagenVO(result);
		return response;	
	}

	@Override
	public XiaImagenResponse removeImage(LuImagenVO input) {
		
		XiaImagenResponse response = new XiaImagenResponse();
		
		if(validator.isIdImagenEmpty(input)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		if(imageRepository.findById(input.getId()).isPresent()) {
			
			imageRepository.deleteById(input.getId());			
			response.setStatus(ServiceNotifications.HPXIAXIAMEX003.message());
		}else {
			response.setStatus(ServiceNotifications.HPXIAXIAMEX008.message());
		}
		
		return response;
	}

	@Override
	public XiaListImageResponse getById(int input) {
		
		if(validator.isIdEmpty(input)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaListImageResponse response = new XiaListImageResponse();

		List<LuImagenEntity> list = imageRepository.getById(input);
		
		List<LuImagenVO> result = list.stream().filter(p -> p.getId() > 0 )
				.map( p -> {
						LuImagenVO prod = new LuImagenVO();
						BeanUtils.copyProperties(p, prod);
						prod.setImagenB64(new String(Base64.getEncoder().encode(prod.getImagen())));
						prod.setImagen(null);
						return prod;
				})
				.collect(Collectors.toList());
		response.setLuImagenVO(result);
		return response;	
	}

	@Override
	public XiaAlmCargaResponse saveAlmCarga(XiaAlmCargaRequest input) {
		
		XiaAlmCargaResponse response = new XiaAlmCargaResponse();
		
		AlmCarga almCarga = new AlmCarga();
				BeanUtils.copyProperties(input.getAlmCargaVO(), almCarga);
				

		Calendar cl = Calendar.getInstance();
		TimeZone id = TimeZone.getTimeZone("America/Mexico_City");
		cl.setTimeZone(id);
		almCarga.setFechaCarga(cl.getTime());
		
		Date date = cl.getTime();
		
		Calendar c = Calendar.getInstance(TimeZone.getTimeZone("America/New_York"));
//		TimeZone ids = TimeZone.getTimeZone("America/New_York");
//		c.setTimeZone(ids);
		almCarga.setFechaCarga(c.getTime());
		
		SimpleDateFormat format = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss.SSS");
		format.setTimeZone(TimeZone.getTimeZone("America/New_York"));
		Calendar cal = format.getCalendar();
			 format.format(date);

//				System.err.println(new Date(format.format(date)));


//		format.format(date)
		
		almCarga = almCargaRepository.save(almCarga);
		int idCarga = almCarga.getId();

				
		if(idCarga > 0) {
			input.getAlmCargaProds().stream().filter(p -> p.getIdAlm() > 0)
				.map( p -> {
					
					int idOrigen = input.getAlmCargaVO().getAlmOrigen();
					int idDestino = input.getAlmCargaVO().getAlmDestino();
					AlmCargaStock stock = almCargaStockRepository.getProdStock(p.getIdAlm(), p.getIdProd());
					
					if((idDestino == idOrigen) && (stock != null)) {
						upadateStock(stock, p, idCarga, TypeActions.ENTRADA.type());
					}else if((idDestino == idOrigen) && (stock == null)) {
						upadateStock(stock, p, idCarga, TypeActions.NUEVA_ENTRADA.type());						
					}else if((idDestino != idOrigen) && (stock == null)) {
						stock = upadateStock(stock, p, idCarga, TypeActions.NUEVA_ENTRADA.type());	
						AlmCargaStock stockSalida = getStockSalida(stock, p.getIdProd(), idOrigen);
						upadateStock(stockSalida, p, idCarga, TypeActions.SALIDA.type());
					}
					else{
						stock = upadateStock(stock, p, idCarga, TypeActions.ENTRADA.type());
						AlmCargaStock stockSalida = getStockSalida(stock, p.getIdProd(), idOrigen);
						upadateStock(stockSalida, p, idCarga, TypeActions.SALIDA.type());
					}
					AlmCargaProd prod = new AlmCargaProd();
					BeanUtils.copyProperties(p, prod);
					prod.setIdCarga(idCarga);
					almCargaProdRepository.save(prod);
				 return null;
			}).collect(Collectors.toList());				
		}
		
		response.setStatus(ServiceNotifications.HPXIAXIAMEX001.message());
		response.setIdCarga(idCarga);
		return response;
	}
	
	private AlmCargaStock upadateStock(AlmCargaStock stock, AlmCargaProdVO p, int idCarga, String actions) {
			
		if (TypeActions.ENTRADA.type().equals(actions)) {
			stock.setStockAct(stock.getStockAct() + p.getCantidad());
			return almCargaStockRepository.save(stock);
		}
		if (TypeActions.SALIDA.type().equals(actions)) {
			stock.setStockAct(stock.getStockAct() - p.getCantidad());
			return almCargaStockRepository.save(stock);
		}
		if(TypeActions.NUEVA_ENTRADA.type().equals(actions)) {
			return stock = saveEntradaProd(p);
		}
		return null;
	}
	
	private AlmCargaStock saveEntradaProd(AlmCargaProdVO p) {
		
		AlmCargaStock newStock = new AlmCargaStock();
		newStock.setCodigoSku(p.getCodigoSku());
		newStock.setDesCorta("Test");
		newStock.setStockAct(p.getCantidad());
		newStock.setStockMax(100);
		newStock.setStockMin(0);
		newStock.setIdAlm(p.getIdAlm());
		newStock.setIdProd(p.getIdProd());
		return almCargaStockRepository.save(newStock);

	}
	
	private AlmCargaStock getStockSalida(AlmCargaStock stock, int idProd, int idOrigen) {
		AlmCargaStock stockSalida = almCargaStockRepository.getProdStock(idOrigen, idProd);
		if(stockSalida == null) {
			stockSalida = new AlmCargaStock();
			BeanUtils.copyProperties(stock, stockSalida);
			stockSalida.setId(0);
			stockSalida.setStockAct(0);
			stockSalida.setIdAlm(idOrigen);
		}
		
		return stockSalida;
	}

	@Override
	public XiaAlmStockCargaResponse getAlmStock(int idAlm) {
		XiaAlmStockCargaResponse response = new XiaAlmStockCargaResponse();
		
		List<AlmCargaStock> stock = almCargaStockRepository.getAlmStock(idAlm);
		
		if(stock.isEmpty()) {
			throw new RecordNotFoundException(ServiceNotifications.ERRXIAXIAMEX004.message().toString());
		}
		
		List<StockAlmVO> stockAlmVOs = stock.stream().filter(p -> p.getIdAlm() > 0)
			.map( p -> {
				StockAlmVO stockAlmVO = new StockAlmVO();
				
				stockAlmVO.setId(p.getId());
				stockAlmVO.setCodigoSku(p.getCodigoSku());
				stockAlmVO.setIdAlm(p.getIdAlm());
				DecimalFormat df = new DecimalFormat("#.00");
				stockAlmVO.setStockAct(new Double(df.format(p.getStockAct())));
				stockAlmVO.setStockMax(p.getStockMax());
				stockAlmVO.setStockMin(p.getStockMin());
				
				Optional<LuProductoEntity> prod = productoRepository.findById(p.getIdProd());
				stockAlmVO.setIdProd(p.getIdProd());
				stockAlmVO.setDesCortaProd(prod.get().getProducDesccorta());
				stockAlmVO.setDesLargaProd(prod.get().getProducDescripcion());
				stockAlmVO.setFacConvert(prod.get().getProducFactconver1());
				
				Optional<LuUnidadEntity> unidadEntity = unidadRepository.findById(prod.get().getIdUnidadMedida());
				stockAlmVO.setIdUnidadMedida(prod.get().getIdUnidadMedida());
				stockAlmVO.setUnidadMedidaDes(unidadEntity.get().getProundDescripcion());
				
				Optional<LuSubUnidadEntity> sub = subUnidadRepository.findById(prod.get().getIdSubUnidadMedida());
				stockAlmVO.setIdSubUnidadMedida(prod.get().getIdSubUnidadMedida());
				stockAlmVO.setSubUnidadMedidaDes(sub.get().getProundDescripcion());
				
				return stockAlmVO;
			}).collect(Collectors.toList());	
		
		response.setStatus("OK");
		response.setDetalleCargaVOs(stockAlmVOs);
		return response;
	}
	
	@Override
	public XiaAlmStockCargaResponse getAlmStockXId(int idProd) {
		
		XiaAlmStockCargaResponse response = new XiaAlmStockCargaResponse();
		
		List<AlmCargaStock> stock = almCargaStockRepository.getProdStockXId(idProd);
		
		if(!stock.isEmpty()) {
			response.setStatus("OK");
		}else {
			response.setStatus("false");
		}
		
		return response;
	}

	@Override
	public XiaAlmMovimientoResponse getMovientosAlm(int idAlm) {
		XiaAlmMovimientoResponse response = new XiaAlmMovimientoResponse();
		
		List<AlmCarga> carga = almCargaRepository.getMovientosAlm(idAlm);
		
		if(carga.isEmpty()) {
//			throw new RecordNotFoundException(ServiceNotifications.ERRXIAXIAMEX004.message().toString());
			response.setStatus("False");
			response.setMovimientoAlmVOs(null);
		}else {
		
			List<AlmDetalleCargaVO> movimientoAlmVOs = carga.stream().filter(p -> p.getId() > 0)
					.map( p -> {
						AlmDetalleCargaVO movimiento = new AlmDetalleCargaVO();
						
						movimiento.setId(p.getId());
						movimiento.setFecha(p.getFechaCarga());
						movimiento.setNotas(p.getNotas());
						movimiento.setStatus(p.getStatusCarga());
						movimiento.setUser(p.getUser());
						movimiento.setIdAlmOrigen(p.getAlmOrigen());
						movimiento.setIdAlmDestino(p.getAlmDestino());
						movimiento.setTipoCarga(p.getTipoCarga());
						movimiento.setCodigo(p.getCodigo());
											
						Optional<LuAlmacenEntity> origen = transacAlmacenRepository.findById(p.getAlmOrigen());
						movimiento.setAlmOrigenDescripcion(origen.get().getDescription());
						Optional<LuAlmacenEntity> destino = transacAlmacenRepository.findById(p.getAlmDestino());
						movimiento.setAlmDestinoDescripcion(destino.get().getDescription());
						
						
						return movimiento;
					}).collect(Collectors.toList());	
			response.setStatus("OK");
			response.setMovimientoAlmVOs(movimientoAlmVOs);
		}
		return response;
	}

	@Override
	public XiaAlmMovimientoResponse getMovientosAlmXDate(int idAlm, String date1, String date2) {	
		
		SimpleDateFormat format = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss.SSS", Locale.US);
		
		Date fecha1 = null;
		Date fecha2 = null;
		try {
			fecha1 = format.parse(date1);
			fecha2 = format.parse(date2);
		} catch (ParseException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		XiaAlmMovimientoResponse response = new XiaAlmMovimientoResponse();
	
		List<AlmCarga> carga = almCargaRepository.getMovientosAlmXDate(idAlm, fecha1, fecha2);
		
		if(carga.isEmpty()) {
			throw new RecordNotFoundException(ServiceNotifications.ERRXIAXIAMEX004.message().toString());
		}
		
		List<AlmDetalleCargaVO> movimientoAlmVOs = carga.stream().filter(p -> p.getId() > 0)
				.map( p -> {
					AlmDetalleCargaVO movimiento = new AlmDetalleCargaVO();
					
					movimiento.setId(p.getId());
					movimiento.setFecha(p.getFechaCarga());
					movimiento.setNotas(p.getNotas());
					movimiento.setStatus(p.getStatusCarga());
					movimiento.setUser(p.getUser());
					movimiento.setIdAlmOrigen(p.getAlmOrigen());
					movimiento.setIdAlmDestino(p.getAlmDestino());
					movimiento.setTipoCarga(p.getTipoCarga());
					movimiento.setCodigo(p.getCodigo());
										
					Optional<LuAlmacenEntity> origen = transacAlmacenRepository.findById(p.getAlmOrigen());
					movimiento.setAlmOrigenDescripcion(origen.get().getDescription());
					Optional<LuAlmacenEntity> destino = transacAlmacenRepository.findById(p.getAlmDestino());
					movimiento.setAlmDestinoDescripcion(destino.get().getDescription());
					XiaAlmMovimientoCargaResponse detalle = getDetalleMovientosAlm(p.getId());
					movimiento.setAlmDetalleVOs(detalle.getAlmDetalleVOs());
					return movimiento;
				}).collect(Collectors.toList());	
		response.setStatus("OK");
		response.setMovimientoAlmVOs(movimientoAlmVOs);
		return response;
	}
	@Override
	public XiaAlmMovimientoCargaResponse getDetalleMovientosAlm(int idCarga) {
		
		XiaAlmMovimientoCargaResponse response = new XiaAlmMovimientoCargaResponse();
		
		List<AlmCargaProd> prods = almCargaProdRepository.getDetalleCarga(idCarga);
		
		if(prods.isEmpty()) {
			throw new RecordNotFoundException(ServiceNotifications.ERRXIAXIAMEX004.message().toString());
		}
		
		List<AlmDetalleVO> detalleVOs = prods.stream().filter(p -> p.getId() != 0)
				.map(p -> {
					AlmDetalleVO detalle = new AlmDetalleVO();
					
					detalle.setCantidad(p.getCantidad());
					
					Optional<LuProductoEntity> prod = productoRepository.findById(p.getIdProd());
					detalle.setId(p.getId());
					detalle.setIdAlmOrigen(p.getIdAlm());
					detalle.setIdProd(p.getIdProd());
					detalle.setPrecioVta(p.getPrecioUnitario());
					detalle.setDesCortaProd(prod.get().getProducDesccorta());
					detalle.setDesLargaProd(prod.get().getProducDescripcion());
					detalle.setFacConvert(prod.get().getProducFactconver1());
					detalle.setIdUnidadMedida(prod.get().getIdUnidadMedida());
					
					detalle.setCodigoSku(p.getCodigoSku());
					
					Optional<LuUnidadEntity> unidad = unidadRepository.findById(prod.get().getIdUnidadMedida());
					if(unidad.isPresent()) {
						detalle.setUnidadMedidaDes(unidad.get().getProundDescripcion());
					}
					Optional<LuSubUnidadEntity> sub = subUnidadRepository.findById(prod.get().getIdSubUnidadMedida());
					if(sub.isPresent()) {
						detalle.setSubUnidadMedidaDes(sub.get().getProundDescripcion());
						detalle.setIdSubUnidadMedida((prod.get().getIdSubUnidadMedida() != 0) ? prod.get().getIdSubUnidadMedida(): 0);
					}
					Optional<LuAlmacenEntity> origen = transacAlmacenRepository.findById(p.getIdAlm());
					if(origen.isPresent()) {
						detalle.setAlmOrigenDescripcion(origen.get().getDescription());
					}
					
					
					
//					ListaPrecioEntity precio = listaPrecioRepository.getPrecioByProductId(p.getIdProd());
//					if(precio != null) {
//						detalle.setPrecioVta(precio.getPrecioVta());
//					}
					
					return detalle;
				}).collect(Collectors.toList());
		
		response.setStatus("OK");
		response.setAlmDetalleVOs(detalleVOs);
		return response;
	}
	@Override
	public XiaSubUnidadListResponse getListSubUnidad() {
		
		XiaSubUnidadListResponse response = new XiaSubUnidadListResponse();
		
		List<LuSubUnidadEntity> list = subUnidadRepository.findAll();
		
		List<LuSubUnidadVO> result = list.stream().filter(p -> p.getId() > 0 )
				.map( p -> new LuSubUnidadVO( p.getId(), p.getProundCodigo(), p.getProundDescripcion(),
						p.getsControl(), p.getsFecha(), p.getsUsuario() ))
				.collect(Collectors.toList());
		response.setDescription(ServiceNotifications.HPXIAXIAMEX007.message());
		response.setLuSubUnidadVOs(result);
		
		return response;
	}
	
	@Override
	public XiaSubUnidadResponse saveSubUnidad(LuSubUnidadVO input) {
		if(validator.isSubUnidadEmpty(input)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaSubUnidadResponse response = new XiaSubUnidadResponse();
		
		LuSubUnidadEntity result = new LuSubUnidadEntity();
		BeanUtils.copyProperties(input, result );
		result.setsFecha(new Date());
		
		result = subUnidadRepository.save(result);
		BeanUtils.copyProperties(result, input );
		
		
		response.setId(input.getId());
		response.setLuSubUnidadVO(input);
		
		return response;
	}
	
	@Override
	public XiaRemoveResponse removeSubUnidad(LuSubUnidadVO input) {
		if(validator.isIdEmpty(input.getId())) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaRemoveResponse response = new XiaRemoveResponse();
		
		LuSubUnidadEntity unidad = new LuSubUnidadEntity();
		unidad.setId(input.getId());

		subUnidadRepository.delete(unidad);
		
		response.setId(input.getId());
		response.setDecription(ServiceNotifications.HPXIAXIAMEX003.message());
		return response;
	}

	@Override
	public XiaListUserAlmacenResponse getUsuarioAlmacen(int idUser) {
		
		if(validator.isIdEmpty(idUser)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaListUserAlmacenResponse response = new XiaListUserAlmacenResponse();
		
		List<UserAlmacen> userAlmacen = userAlmacenRepository.getUserAlmacen(idUser);
		
		
		List<UserAlmacenVO> listUserAlmacen = userAlmacen.stream().filter(p -> p.getId() != 0)
				.map(p -> {
					UserAlmacenVO userAlmacenVO = new UserAlmacenVO();
					BeanUtils.copyProperties(p, userAlmacenVO);
					LuAlmacenEntity entity = transacAlmacenRepository.getById(userAlmacenVO.getIdAlmacen());
					userAlmacenVO.setTypeAlm(entity.getStoreKind());
					userAlmacenVO.setDescriptionAlm(entity.getDescription());
					userAlmacenVO.setLocation(entity.getLocation());
					return userAlmacenVO;
				}).collect(Collectors.toList());
		
		response.setDescription("OK");
		response.setListUserAlmacenVO(listUserAlmacen);
		
		return response;
	}

	@Override
	public XiaUserAlmacenResponse saveUsuarioAlmacen(UserAlmacenVO input) {
		if(validator.isUserAlmacen(input)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaUserAlmacenResponse response = new XiaUserAlmacenResponse();
		
		UserAlmacen userAlmacen = new UserAlmacen();
		BeanUtils.copyProperties(input, userAlmacen);
		
		userAlmacen = userAlmacenRepository.save(userAlmacen);
		BeanUtils.copyProperties(userAlmacen, input );
		
		response.setId(input.getId());
		response.setUserAlmacenVO(input);
		
		return response;
	}

	@Override
	public XiaUserAlmacenResponse removeUsuarioAlmacen(UserAlmacenVO input) {
		
		if(validator.isIdEmpty(input.getId())) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaUserAlmacenResponse response = new XiaUserAlmacenResponse();
		
		UserAlmacen userAlmacen = new UserAlmacen();
		BeanUtils.copyProperties(input, userAlmacen);
		
		userAlmacenRepository.delete(userAlmacen);
		
		response.setId(input.getId());
		response.setUserAlmacenVO(input);
		
		return response;
	}
	
	
	@Override
	public XiaAlmStockCargaResponse updateAlmCargaStatus(int idCarga, int status) {
		
		XiaAlmStockCargaResponse response = new XiaAlmStockCargaResponse();
		
		Integer alm = almCargaRepository.updateAlmCargaStatus(idCarga, String.valueOf(status));
		
		if(alm == 1) {
			response.setStatus("OK");
		}else {
			response.setStatus("false");
		}
		
		return response;
	}

	@Override
	public XiaImpuestoResponse getImpuestoGpoProd(int idProd) {
		
		XiaImpuestoResponse response = new XiaImpuestoResponse();
		
		List<DesImpuestoGpoRelVO> list = 
				impuestoGpoRelRepository.getImpuestoById(idProd);
		
		if(list.isEmpty()) {
			response.setStatus(ServiceNotifications.HPXIAXIAMEX008.message());
		}else {
			response.setStatus(ServiceNotifications.HPXIAXIAMEX007.message());
			response.setImpuesto(list);
		}
		
		
		return response;
	}

	@Override
	public XiaImpuestoResponse saveImpuesto(ImpuestoVO impuestoVO) {
		if(validator.isImpuesto(impuestoVO)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaImpuestoResponse response = new XiaImpuestoResponse();
		
		Impuesto imp = new Impuesto();
		
		BeanUtils.copyProperties(impuestoVO, imp);
		
		impuestoRepository.save(imp);
		
		response.setStatus(ServiceNotifications.HPXIAXIAMEX001.message());
		
		return response;
	}

	@Override
	public XiaImpuestoResponse saveGrupo(ImpuestoGpoVO impuestoGpoVO) {
		if(validator.isImpuestoGpo(impuestoGpoVO)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}

		XiaImpuestoResponse response = new XiaImpuestoResponse();
		
		ImpuestoGpo imp = new ImpuestoGpo();
		
		BeanUtils.copyProperties(impuestoGpoVO, imp);
		
		impuestoGpoRepository.save(imp);
		
		response.setStatus(ServiceNotifications.HPXIAXIAMEX001.message());
		
		return response;
	}

	@Override
	public XiaImpuestoResponse saveGrpRel(ImpuestoGpoRelVO impuestoGpoProdVO) {
		if(validator.isImpuestoGpoProd(impuestoGpoProdVO)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaImpuestoResponse response = new XiaImpuestoResponse();
		
		ImpuestoGpoRel imp = new ImpuestoGpoRel();
		
		BeanUtils.copyProperties(impuestoGpoProdVO, imp);
		
		impuestoGpoRelRepository.save(imp);
		
		response.setStatus(ServiceNotifications.HPXIAXIAMEX001.message());
		
		return response;
	}

	@Override
	public XiaImpuestoResponse getListaImpuesto() {
		
		XiaImpuestoResponse response = new XiaImpuestoResponse();
		
		List<Impuesto> list = 
				impuestoRepository.findAll();
		
		if(list.isEmpty()) {
			response.setStatus(ServiceNotifications.HPXIAXIAMEX008.message());
		}else {
			response.setStatus(ServiceNotifications.HPXIAXIAMEX007.message());
		}
		
		List<ImpuestoVO> listImpuestoVO = list.stream().filter(p -> p.getId() != 0)
				.map(p -> {
					ImpuestoVO impuestoVO = new ImpuestoVO();
					BeanUtils.copyProperties(p, impuestoVO);
					return impuestoVO;
				}).collect(Collectors.toList());
		response.setImpuestoVOs(listImpuestoVO);
		return response;
	}
	
	@Override
	public XiaImpuestoResponse getListaGrupo() {
		
		XiaImpuestoResponse response = new XiaImpuestoResponse();
		
		List<ImpuestoGpo> list = 
				impuestoGpoRepository.findAll();
		
		if(list.isEmpty()) {
			response.setStatus(ServiceNotifications.HPXIAXIAMEX008.message());
		}else {
			response.setStatus(ServiceNotifications.HPXIAXIAMEX007.message());
		}
		
		List<ImpuestoGpoVO> listImpuestoGpoVO = list.stream().filter(p -> p.getId() != 0)
				.map(p -> {
					ImpuestoGpoVO impuestoVO = new ImpuestoGpoVO();
					BeanUtils.copyProperties(p, impuestoVO);
					return impuestoVO;
				}).collect(Collectors.toList());
		response.setImpuestoGpoVOs(listImpuestoGpoVO);
		return response;
	}

	@Override
	public XiaImpuestoResponse saveProdGpo(ImpuestoProdGpoVO input) {
		if(validator.isImpuestoProdGpo(input)) {
			throw new BadRequestException(ServiceNotifications.ERRXIAXIAMEX004.message());
		}
		
		XiaImpuestoResponse response = new XiaImpuestoResponse();
		
		ImpuestoProdGpo imp = new ImpuestoProdGpo();
		
		BeanUtils.copyProperties(input, imp);
		
		impuestoProdGpoRepository.save(imp);
		
		response.setStatus(ServiceNotifications.HPXIAXIAMEX001.message());
		
		return response;
	}

	private List<ProdSalesVO> prodSalesVOs(List<AlmCargaStock> stock) {
		
		List<ProdSalesVO> prodSalesVOs = stock.stream().filter(p -> p.getIdAlm() > 0)
				.map( p -> {
					ProdSalesVO prodSalesVO = new ProdSalesVO();
					
					prodSalesVO.setId(p.getId());
					prodSalesVO.setCodigoSku(p.getCodigoSku());
					prodSalesVO.setIdAlm(p.getIdAlm());
					DecimalFormat df = new DecimalFormat("#.00");
					prodSalesVO.setStockAct(new Double(df.format(p.getStockAct())));
					prodSalesVO.setStockMax(p.getStockMax());
					prodSalesVO.setStockMin(p.getStockMin());
					
					Object[] list = productoRepository.getProductById(p.getIdProd());
					Object[] obj = (Object[]) list[0];
					//Optional<LuProductoEntity> prod = productoRepository.findById(p.getIdProd());
					
					LuProductoVO prod = new LuProductoVO();
					BeanUtils.copyProperties(obj[0], prod);
					prodSalesVO.setIdProd(prod.getId());
					prodSalesVO.setDesCortaProd(prod.getProducDesccorta());
					prodSalesVO.setDesLargaProd(prod.getProducDescripcion());
					prodSalesVO.setFacConvert(prod.getProducFactconver1());
					prodSalesVO.setProducCodbarras(prod.getProducCodbarras());
					prodSalesVO.setProducCodigo(prod.getProducCodigo());
					
					LuFabricanteVO fabricante = new LuFabricanteVO();
					BeanUtils.copyProperties(obj[1], fabricante);
					prodSalesVO.setLuFabricanteVO(fabricante);
					
					LuMarcaVO marca = new LuMarcaVO();
					BeanUtils.copyProperties(obj[2], marca);
					prodSalesVO.setLuMarcaVO(marca);
					
					LuPresentacionVO presentacion = new LuPresentacionVO();
					BeanUtils.copyProperties(obj[3], presentacion);
					prodSalesVO.setLuPresentacionVO(presentacion);
					
					LuSegmentoVO segmento = new LuSegmentoVO();
					BeanUtils.copyProperties(obj[4], segmento);
					prodSalesVO.setLuSegmentoVO(segmento);
					
					//Optional<LuUnidadEntity> unidadEntity = unidadRepository.findById(prod.get().getIdUnidadMedida());
					LuUnidadVO unidad = new LuUnidadVO();
					BeanUtils.copyProperties(obj[5], unidad);
					prodSalesVO.setIdUnidadMedida(unidad.getId());
					prodSalesVO.setUnidadMedidaDes(unidad.getProundDescripcion());
					
					//Optional<LuSubUnidadEntity> sub = subUnidadRepository.findById(prod.get().getIdSubUnidadMedida());
					LuSubUnidadVO subUnidad = new LuSubUnidadVO();
					BeanUtils.copyProperties(obj[6], subUnidad);
					prodSalesVO.setIdSubUnidadMedida(subUnidad.getId());
					prodSalesVO.setSubUnidadMedidaDes(subUnidad.getProundDescripcion());
					
					ListaPrecioEntity lprecio = listaPrecioRepository.getPrecioByProductId(prod.getId());
					
					if(lprecio != null) {
						ListaPrecioVO precio = new ListaPrecioVO();
						BeanUtils.copyProperties(lprecio, precio);
						prodSalesVO.setListaPrecioVO(precio);
					}
					
					return prodSalesVO;
					
				}).collect(Collectors.toList());	

			
			return prodSalesVOs;	
	}
	
}
