<div id="pidLoginApp"
     data-js="https://cdn.jsdelivr.net/gh/atilafs94/pid-script@main/pid-login.js?v=1"
     data-auth-url="https://default5f6fd11ecdf545a59338b501dcefea.b5.environment.api.powerplatform.com:443/powerautomate/automations/direct/cu/02/workflows/51445cd5f6e44ed784cdc0fcf68de341/triggers/manual/paths/invoke?api-version=1&amp;sp=%2Ftriggers%2Fmanual%2Frun&amp;sv=1.0&amp;sig=OCg4yqZ3alPrFz6FHc_24Vii_7LJHY_caMGzT1u528g"
     data-next-url="https://tjpa.jus.br/PortalExterno/institucional/OperadorPID/1643300-teste1.xhtml"
     data-first-access-url="COLE_AQUI_A_URL_DA_PAGINA_DE_PRIMEIRO_ACESSO"
     style="position:fixed;top:0;left:0;right:0;bottom:0;width:100vw;height:100vh;z-index:2147483647;overflow-y:auto;overflow-x:hidden;background:linear-gradient(135deg,#0f172a 0%,#1e293b 55%,#0c4a6e 100%);padding:24px;box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;display:flex;align-items:center;justify-content:center;">
	<div style="width:100%;max-width:430px;margin:auto;background:#ffffff;border:1px solid rgba(226,232,240,0.9);border-radius:16px;padding:28px;box-sizing:border-box;box-shadow:0 24px 50px -12px rgba(2,6,23,0.45);">

		<!-- BOTÃO DE 1º ACESSO ACIMA DO LOGIN -->
		<div style="display:flex;justify-content:space-between;align-items:center;background:#f0f9ff;border:1px solid #bae6fd;border-radius:10px;padding:10px 14px;margin-bottom:20px;gap:10px;">
			<div style="font-size:12px;color:#0369a1;line-height:1.3;">
				<strong style="display:block;font-size:12px;color:#0c4a6e;">Ainda não tem senha?</strong>
				Ative seu acesso institucional
			</div>
			<button id="pidBtnPrimeiroAcesso" type="button"
			        style="padding:8px 13px;background:#0284c7;color:#ffffff;border:none;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;">
				1º acesso
			</button>
		</div>

		<!-- TELA DE ENTRAR -->
		<div id="pidBoxEntrar">
			<div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;">
				<img alt="TJPA" src="https://www.tjpa.jus.br/CMSPortal/VisualizarImagem?idImagem=2313117"
				     style="width:42px;height:47px;object-fit:contain;flex-shrink:0;" />
				<div>
					<h3 style="margin:0;font-size:19px;font-weight:800;color:#0f172a;letter-spacing:-0.02em;">
						Acesso ao Registro &mdash; PID
					</h3>
					<p style="margin:3px 0 0;font-size:12.5px;color:#64748b;">
						Entre com seu usuário do TJPA e senha cadastrada.
					</p>
				</div>
			</div>

			<label for="pidUser" style="display:block;font-size:12px;font-weight:700;margin-bottom:6px;color:#334155;text-transform:uppercase;letter-spacing:0.04em;">
				Usuário
			</label>
			<input id="pidUser" placeholder="ex: joao.silva" type="text"
			       style="width:100%;box-sizing:border-box;padding:11px 13px;margin-bottom:14px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;color:#0f172a;background:#f8fafc;outline:none;" />

			<label for="pidPass" style="display:block;font-size:12px;font-weight:700;margin-bottom:6px;color:#334155;text-transform:uppercase;letter-spacing:0.04em;">
				Senha
			</label>
			<input id="pidPass" placeholder="Digite sua senha" type="password"
			       style="width:100%;box-sizing:border-box;padding:11px 13px;margin-bottom:18px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;color:#0f172a;background:#f8fafc;outline:none;" />

			<button id="pidBtnGo" type="button"
			        style="width:100%;padding:12px;background:linear-gradient(135deg,#0284c7 0%,#1d4ed8 100%);color:#ffffff;border:none;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 8px 18px -6px rgba(29,78,216,0.45);">
				Entrar no Sistema
			</button>

			<div style="margin-top:14px;text-align:center;">
				<button id="pidLinkRec" type="button"
				        style="background:none;border:none;color:#0284c7;font-size:12.5px;font-weight:600;cursor:pointer;text-decoration:underline;">
					Esqueci minha senha
				</button>
			</div>

			<div id="pidMsgLogin" style="display:none;margin-top:14px;padding:10px 12px;border-radius:10px;font-size:12.5px;font-weight:600;"></div>
		</div>

		<!-- TELA DE RECUPERAR SENHA -->
		<div id="pidBoxRec" style="display:none;">
			<div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;">
				<img alt="TJPA" src="https://www.tjpa.jus.br/CMSPortal/VisualizarImagem?idImagem=2313117"
				     style="width:42px;height:47px;object-fit:contain;flex-shrink:0;" />
				<div>
					<h3 style="margin:0;font-size:19px;font-weight:800;color:#0f172a;letter-spacing:-0.02em;">
						Recuperar Senha
					</h3>
					<p style="margin:3px 0 0;font-size:12.5px;color:#64748b;">
						Enviaremos uma nova senha para o seu e-mail institucional.
					</p>
				</div>
			</div>

			<label for="pidRecUser" style="display:block;font-size:12px;font-weight:700;margin-bottom:6px;color:#334155;text-transform:uppercase;letter-spacing:0.04em;">
				Usuário
			</label>
			<input id="pidRecUser" placeholder="ex: joao.silva" type="text"
			       style="width:100%;box-sizing:border-box;padding:11px 13px;margin-bottom:18px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;color:#0f172a;background:#f8fafc;outline:none;" />

			<button id="pidBtnRec" type="button"
			        style="width:100%;padding:12px;background:linear-gradient(135deg,#0284c7 0%,#1d4ed8 100%);color:#ffffff;border:none;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 8px 18px -6px rgba(29,78,216,0.45);">
				Enviar Nova Senha por E-mail
			</button>

			<div style="margin-top:14px;text-align:center;">
				<button id="pidLinkVoltar" type="button"
				        style="background:none;border:none;color:#475569;font-size:12.5px;font-weight:600;cursor:pointer;text-decoration:underline;">
					Voltar para o login
				</button>
			</div>

			<div id="pidMsgRec" style="display:none;margin-top:14px;padding:10px 12px;border-radius:10px;font-size:12.5px;font-weight:600;"></div>
		</div>

	</div>

	<img alt="" src="https://www.tjpa.jus.br/CMSPortal/VisualizarImagem?idImagem=2313117"
	     style="display:none;"
	     onload="if(!window.__pidLoginLoaded){window.__pidLoginLoaded=true;var el=document.getElementById('pidLoginApp');var u=el&&el.getAttribute('data-js');if(u){var s=document.createElement('script');s.src=u;document.body.appendChild(s);}}" />
</div>
